// region specific sample day generators used when a region has no free live api
// each pattern is a plausible shape, not a scientific forecast, labeled as sample in the ui

const PATTERNS = {
  'uk-national':   { baseline: 220, amplitude: 140, peakHour: 10, noise: 40 },
  'uk-london':     { baseline: 220, amplitude: 140, peakHour: 10, noise: 40 },
  'uk-manchester': { baseline: 220, amplitude: 140, peakHour: 10, noise: 40 },
  'uk-edinburgh':  { baseline: 200, amplitude: 150, peakHour: 10, noise: 40 },

  germany:         { baseline: 380, amplitude: 160, peakHour: 19, noise: 45 },
  france:          { baseline: 70,  amplitude: 35,  peakHour: 19, noise: 10 },
  'us-california': { baseline: 280, amplitude: 180, peakHour: 20, noise: 35, dipHour: 13, dipDepth: 160 },
  'us-texas':      { baseline: 350, amplitude: 140, peakHour: 16, noise: 50 },
  australia:       { baseline: 500, amplitude: 180, peakHour: 19, noise: 30, dipHour: 12, dipDepth: 180 },
  japan:           { baseline: 450, amplitude: 50,  peakHour: 19, noise: 20 },
}

// generates 48 half hour slots starting from the next half hour boundary
// uses the region's pattern parameters to build a plausible intensity curve
export function buildSampleDay(regionId) {
  const pattern = PATTERNS[regionId] ?? PATTERNS['uk-national']
  const now = new Date()
  const start = new Date(now)
  start.setMinutes(now.getMinutes() < 30 ? 0 : 30, 0, 0)

  const slots = []
  for (let i = 0; i < 48; i++) {
    const from = new Date(start.getTime() + i * 30 * 60 * 1000)
    const to = new Date(from.getTime() + 30 * 60 * 1000)
    const hour = from.getHours() + from.getMinutes() / 60
    const phase = pattern.peakHour - 6
    const main = pattern.baseline + pattern.amplitude * Math.sin((hour - phase) * Math.PI / 12)
    let dip = 0
    if (pattern.dipHour != null) {
      const dipDist = Math.abs(hour - pattern.dipHour)
      dip = -pattern.dipDepth * Math.max(0, 1 - dipDist / 3)
    }
    const noise = (Math.random() - 0.5) * pattern.noise
    const intensity = Math.max(40, Math.round(main + dip + noise))
    slots.push({
      from: from.toISOString(),
      to: to.toISOString(),
      intensity,
      index: intensity < 150 ? 'very low' : intensity < 250 ? 'low' : intensity < 350 ? 'moderate' : 'high',
    })
  }
  return slots
}
