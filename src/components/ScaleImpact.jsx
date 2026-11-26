// the scale impact section that multiplies the individual saving across a hypothetical population
// gives the project its climate scale narrative without inventing any numbers

import { emissionsToKmDriven, projectImpact } from '../utils/calculations.js'

export function ScaleImpact({ savingsGrams, applianceLabel }) {
  if (!savingsGrams || savingsGrams <= 0) return null

  const households = 1000
  const totalKg = projectImpact(savingsGrams, households)
  const km = emissionsToKmDriven(totalKg * 1000)

  return (
    <section className="max-w-4xl mx-auto px-6 mt-20 text-center">
      <h2 className="font-display text-xs uppercase tracking-[0.3em] text-ink-muted mb-6">
        Scale impact
      </h2>
      <p className="font-display text-2xl md:text-4xl leading-tight text-ink">
        If <span className="text-clean">{households.toLocaleString()} households</span> shift one{' '}
        {applianceLabel.toLowerCase()} cycle into today's cleanest half hour,
        that is <span className="text-clean">{Math.round(totalKg).toLocaleString()} kg CO2</span> saved,
        the same as taking a petrol car off the road for{' '}
        <span className="text-clean">{Math.round(km).toLocaleString()} km</span>.
      </p>
    </section>
  )
}
