// helpers for converting a carbon intensity reading to a color on the green to red scale
// the scale is anchored to typical uk grid values, roughly 50 g per kwh at the cleanest
// and 500 g per kwh at the dirtiest moments

const CLEAN_RGB = [0, 255, 136]
const WARN_RGB = [255, 209, 102]
const DIRTY_RGB = [255, 68, 68]

// linearly interpolates between two rgb triplets for a given progress value from 0 to 1
function lerpColor(a, b, t) {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]
}

// returns a hex color string for a given intensity in grams of co2 per kwh
// values below 150 are considered clean and above 400 are dirty, with a smooth gradient between
export function intensityToHex(intensity) {
  const clamped = Math.max(50, Math.min(500, intensity))
  let rgb
  if (clamped <= 275) {
    const t = (clamped - 50) / 225
    rgb = lerpColor(CLEAN_RGB, WARN_RGB, t)
  } else {
    const t = (clamped - 275) / 225
    rgb = lerpColor(WARN_RGB, DIRTY_RGB, t)
  }
  return '#' + rgb.map(c => Math.round(c).toString(16).padStart(2, '0')).join('')
}

// returns a short classification label for an intensity value, used in tooltips and aria text
export function intensityLabel(intensity) {
  if (intensity <= 150) return 'very clean'
  if (intensity <= 250) return 'moderate'
  if (intensity <= 400) return 'dirty'
  return 'very dirty'
}
