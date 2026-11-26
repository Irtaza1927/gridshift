// the three dimensional bar chart that is the visual centerpiece of the app
// each bar represents a half hour slot of the next 24 hours and its height and color
// encode the grid carbon intensity at that moment
//
// visual pass is tuned for a premium feel:
//   reflective mirror floor so bars cast a soft reflection beneath them
//   hdr bloom post process so the emissive materials actually glow and bleed
//   floating green sparkles for atmospheric depth
//   rounded beveled bars that look modeled instead of placeholder cubes
//   entry wave animation where bars grow up from the ground in sequence on mount
//   cleanest slot pulses green, dirtiest pulses red, both sit on bright discs
//   a thin white vertical marker shows the current moment on the time axis
//   a yellow badge is shown when the chart is drawn from sample data

import { Suspense, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Html,
  MeshReflectorMaterial,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { intensityToHex } from '../utils/colors.js'

const DISPLAY_SLOT_COUNT = 48
const BAR_WIDTH = 0.3
const BAR_GAP = 0.08
const ENTRY_DELAY_PER_BAR = 0.012
const ENTRY_DURATION = 0.7

export function Chart3D({ slots, cleanIndex, dirtyIndex, sampleMode }) {
  if (!slots || slots.length === 0) {
    return (
      <div className="h-[460px] md:h-[520px] flex items-center justify-center text-ink-muted rounded-2xl glass">
        Loading grid forecast...
      </div>
    )
  }

  const visible = slots.slice(0, DISPLAY_SLOT_COUNT)

  return (
    <div className="relative h-[460px] md:h-[560px] rounded-2xl glass overflow-hidden">
      <Canvas
        camera={{ position: [0, 10, 24], fov: 45 }}
        dpr={[1, 2]}
        shadows
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#0A0F0D']} />
        <fog attach="fog" args={['#0A0F0D', 24, 50]} />

        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 15, 10]} intensity={0.9} color="#ffffff" castShadow />
        <pointLight position={[0, 6, 6]} intensity={0.8} color="#00FF88" />
        <pointLight position={[-10, 4, 0]} intensity={0.3} color="#4080FF" />

        <ReflectorFloor />

        <Sparkles
          count={80}
          scale={[30, 10, 12]}
          position={[0, 4, 0]}
          size={2.2}
          speed={0.25}
          color="#00FF88"
          opacity={0.35}
        />

        <Suspense fallback={null}>
          <Bars slots={visible} cleanIndex={cleanIndex} dirtyIndex={dirtyIndex} />
          <NowMarker slots={visible} />
        </Suspense>

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={1.15}
            luminanceThreshold={0.4}
            luminanceSmoothing={0.85}
            mipmapBlur
          />
        </EffectComposer>

        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.1}
          minDistance={16}
          maxDistance={34}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>
      <ChartOverlay slots={visible} sampleMode={sampleMode} />
    </div>
  )
}

// mirror style floor built from drei's MeshReflectorMaterial
// the reflection is deliberately blurred so it feels like a wet obsidian surface not a hard mirror
function ReflectorFloor() {
  return (
    <group position={[0, -0.01, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 24]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1.2}
          mixStrength={22}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0d1512"
          metalness={0.6}
          mirror={0.35}
        />
      </mesh>
      <gridHelper args={[60, 60, '#1f3a2d', '#152921']} position={[0, 0.001, 0]} />
    </group>
  )
}

// distributes all bars evenly along the x axis and centers the whole row at the origin
function Bars({ slots, cleanIndex, dirtyIndex }) {
  const total = slots.length
  const step = BAR_WIDTH + BAR_GAP
  const offset = -((total - 1) * step) / 2

  return (
    <group>
      {slots.map((slot, i) => (
        <Bar
          key={slot.from}
          slot={slot}
          index={i}
          x={offset + i * step}
          width={BAR_WIDTH}
          isClean={i === cleanIndex}
          isDirty={i === dirtyIndex}
        />
      ))}
    </group>
  )
}

// a single rounded bar with a stagger based entry wave, hover lift and emissive pulse
// the final y scale is entry progress times hover scale, so both animations compose cleanly
function Bar({ slot, index, x, width, isClean, isDirty }) {
  const meshRef = useRef()
  const hoverScaleRef = useRef(1)
  const entryStartRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const height = Math.max(0.1, slot.intensity / 45)
  const color = intensityToHex(slot.intensity)

  // start the bar at zero height on mount so no frame of full height flashes before animation
  useLayoutEffect(() => {
    if (!meshRef.current) return
    meshRef.current.scale.y = 0.001
    meshRef.current.position.y = 0
    meshRef.current.material.emissiveIntensity = 0
  }, [])

  useFrame((state, delta) => {
    if (!meshRef.current) return
    if (entryStartRef.current === null) {
      entryStartRef.current = state.clock.elapsedTime
    }
    const elapsed = state.clock.elapsedTime - entryStartRef.current - index * ENTRY_DELAY_PER_BAR
    const entryProgress = Math.max(0, Math.min(1, elapsed / ENTRY_DURATION))
    const entryEased = 1 - Math.pow(1 - entryProgress, 3)

    const hoverTarget = hovered ? 1.18 : 1
    hoverScaleRef.current += (hoverTarget - hoverScaleRef.current) * Math.min(1, delta * 10)

    const finalScale = Math.max(0.001, entryEased * hoverScaleRef.current)
    meshRef.current.scale.y = finalScale
    meshRef.current.position.y = (height * finalScale) / 2

    if (isClean) {
      meshRef.current.material.emissiveIntensity =
        entryEased * (0.95 + Math.sin(state.clock.elapsedTime * 2.2) * 0.2)
    } else if (isDirty) {
      meshRef.current.material.emissiveIntensity =
        entryEased * (0.6 + Math.sin(state.clock.elapsedTime * 1.8) * 0.18)
    } else {
      meshRef.current.material.emissiveIntensity = entryEased * 0.18
    }
  })

  return (
    <group position={[x, 0, 0]}>
      <RoundedBox
        ref={meshRef}
        args={[width, height, width]}
        radius={0.04}
        smoothness={4}
        onPointerOver={e => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
        castShadow
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0}
          metalness={0.2}
          roughness={0.3}
        />
      </RoundedBox>

      {isClean && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[width * 1.6, 32]} />
          <meshBasicMaterial color="#00FF88" transparent opacity={0.45} />
        </mesh>
      )}

      {isDirty && (
        <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[width * 1.6, 32]} />
          <meshBasicMaterial color="#FF4444" transparent opacity={0.4} />
        </mesh>
      )}

      {hovered && (
        <Html position={[0, height + 0.6, 0]} center distanceFactor={9}>
          <div className="pointer-events-none px-3 py-2 rounded-lg bg-canvas/90 border border-white/10 text-xs whitespace-nowrap shadow-xl">
            <div className="font-semibold text-ink">{formatClock(slot.from)}</div>
            <div className="text-ink-muted">{Math.round(slot.intensity)} g CO2 per kWh</div>
          </div>
        </Html>
      )}
    </group>
  )
}

// thin vertical marker that sits where the current moment falls on the time axis
// positions itself relative to the first slot's half hour window so judges can see "you are here"
function NowMarker({ slots }) {
  if (!slots || slots.length === 0) return null
  const step = BAR_WIDTH + BAR_GAP
  const offset = -((slots.length - 1) * step) / 2

  const now = Date.now()
  const slotStart = new Date(slots[0].from).getTime()
  const slotEnd = new Date(slots[0].to).getTime()
  const span = slotEnd - slotStart || 1
  const p = Math.max(0, Math.min(1, (now - slotStart) / span))
  const x = offset - step / 2 + p * step

  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 7, 0]}>
        <boxGeometry args={[0.04, 14, 0.04]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
      </mesh>
      <Html position={[0, 14.4, 0]} center distanceFactor={10}>
        <div className="pointer-events-none text-[10px] text-ink-muted font-mono uppercase tracking-widest">
          now
        </div>
      </Html>
    </group>
  )
}

// legend and axis overlay rendered on top of the canvas in regular html
// the sample day badge sits alongside the drag hint so they never overlap
function ChartOverlay({ slots, sampleMode }) {
  const first = slots[0]
  const last = slots[slots.length - 1]
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4">
      <div className="flex items-center justify-between text-xs text-ink-muted">
        <div className="flex items-center gap-3">
          <Swatch color="#00FF88" label="Clean" />
          <Swatch color="#FFD166" label="Medium" />
          <Swatch color="#FF4444" label="Dirty" />
        </div>
        <div className="flex items-center gap-3">
          {sampleMode && (
            <span className="px-2.5 py-1 rounded-full bg-warn/15 border border-warn/40 text-warn">
              Sample day
            </span>
          )}
          <span className="hidden md:block">Drag to rotate, scroll to zoom</span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-ink-muted font-mono">
        <span>{first ? formatClock(first.from) : ''}</span>
        <span>+12 h</span>
        <span>+24 h</span>
        <span>{last ? formatClock(last.to) : ''}</span>
      </div>
    </div>
  )
}

// a small colored square plus a text label used in the chart legend
function Swatch({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-3 h-3 rounded-sm" style={{ background: color }} />
      <span>{label}</span>
    </div>
  )
}

// short hour and minute formatter used by the tooltip and the axis overlay
function formatClock(iso) {
  const d = new Date(iso)
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`
}
