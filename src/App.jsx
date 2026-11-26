// top level component that composes the whole single page experience
// renders the landing picker until a region is chosen, then either a pre calculate prompt
// or the full dashboard depending on whether the user has pressed calculate
// owns the region selection, appliance selection, user confirmed kwh value, and a reveal key
// that retriggers the hero reveal animation on every calculate press

import { useMemo, useState } from 'react'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Chart3D } from './components/Chart3D.jsx'
import { ImpactStrip } from './components/ImpactStrip.jsx'
import { ScaleImpact } from './components/ScaleImpact.jsx'
import { Landing } from './components/Landing.jsx'
import { NoDataView } from './components/NoDataView.jsx'
import { Footer } from './components/Footer.jsx'
import { useCarbonData } from './hooks/useCarbonData.js'
import { APPLIANCES } from './utils/appliances.js'
import { calculateSavings } from './utils/calculations.js'
import { REGION_STATUS } from './utils/regions.js'

export default function App() {
  const [region, setRegion] = useState(null)
  const [selectedAppliance, setSelectedAppliance] = useState(APPLIANCES[0])
  const [kwhInput, setKwhInput] = useState(String(APPLIANCES[0].kwh))
  const [confirmedKwh, setConfirmedKwh] = useState(APPLIANCES[0].kwh)
  const [hasCalculated, setHasCalculated] = useState(false)
  const [revealKey, setRevealKey] = useState(0)
  const { slots, source } = useCarbonData(region)

  const { cleanSlot, dirtySlot, cleanIndex, dirtyIndex } = useMemo(
    () => findExtremes(slots.slice(0, 48)),
    [slots],
  )

  const savingsGrams = cleanSlot && dirtySlot
    ? calculateSavings(cleanSlot.intensity, dirtySlot.intensity, confirmedKwh)
    : 0

  const sampleMode = source === 'sample' || source === 'error'
  const noDataMode = region && region.status === REGION_STATUS.NONE
  const dashboardMode = region && !noDataMode

  // the typed value differs from what the calculation is currently using
  // used to make the calculate button glow and prompt the user to apply
  const parsedKwh = parseFloat(kwhInput)
  const isStale = Number.isFinite(parsedKwh) && parsedKwh !== confirmedKwh

  // changing region resets the whole experience back to the pre calculate state
  // so judges and users see a fresh "ready when you are" screen after each switch
  function handleChangeRegion(newRegion) {
    setRegion(newRegion)
    setHasCalculated(false)
  }

  // picking an appliance updates the preset, the input and the confirmed value together
  // if the user has already pressed calculate once, the dashboard updates in place for a snappy demo
  function handleSelectAppliance(app) {
    setSelectedAppliance(app)
    setKwhInput(String(app.kwh))
    setConfirmedKwh(app.kwh)
  }

  // applies the typed kwh value to the calculation and unlocks the dashboard on first press
  // the reveal key bumps on every press so the headline animation replays each time
  function handleCalculate() {
    const next = parseFloat(kwhInput)
    setConfirmedKwh(Number.isFinite(next) && next > 0 ? next : 0)
    setHasCalculated(true)
    setRevealKey(k => k + 1)
  }

  return (
    <div className="grid-bg min-h-full relative">
      <Header status={source} regionName={region?.label} />

      <main className="relative z-10 pb-12">
        {!region && <Landing onSelectRegion={handleChangeRegion} />}

        {noDataMode && (
          <NoDataView region={region} onChangeRegion={handleChangeRegion} />
        )}

        {dashboardMode && (
          <>
            <Hero
              region={region}
              onChangeRegion={handleChangeRegion}
              cleanSlot={cleanSlot}
              savingsGrams={savingsGrams}
              selectedAppliance={selectedAppliance}
              onSelectAppliance={handleSelectAppliance}
              kwhInput={kwhInput}
              onKwhChange={setKwhInput}
              onCalculate={handleCalculate}
              isStale={isStale}
              hasCalculated={hasCalculated}
              revealKey={revealKey}
              sampleMode={sampleMode}
            />

            {hasCalculated && (
              <>
                <section className="max-w-6xl mx-auto px-6">
                  <Chart3D
                    slots={slots}
                    cleanIndex={cleanIndex}
                    dirtyIndex={dirtyIndex}
                    sampleMode={sampleMode}
                  />
                </section>
                <ImpactStrip
                  cleanSlot={cleanSlot}
                  dirtySlot={dirtySlot}
                  savingsGrams={savingsGrams}
                  applianceLabel={selectedAppliance.label}
                />
                <ScaleImpact
                  savingsGrams={savingsGrams}
                  applianceLabel={selectedAppliance.label}
                />
              </>
            )}
          </>
        )}

        <Footer />
      </main>
    </div>
  )
}

// scans the slot list and returns the cleanest and dirtiest slots with their indices
// ties are broken by taking the first occurrence which keeps results stable across renders
function findExtremes(slots) {
  if (!slots || slots.length === 0) {
    return { cleanSlot: null, dirtySlot: null, cleanIndex: -1, dirtyIndex: -1 }
  }
  let cleanIndex = 0
  let dirtyIndex = 0
  for (let i = 1; i < slots.length; i++) {
    if (slots[i].intensity < slots[cleanIndex].intensity) cleanIndex = i
    if (slots[i].intensity > slots[dirtyIndex].intensity) dirtyIndex = i
  }
  return {
    cleanSlot: slots[cleanIndex],
    dirtySlot: slots[dirtyIndex],
    cleanIndex,
    dirtyIndex,
  }
}
