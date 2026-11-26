// landing view shown before any region is selected
// keeps the surface free of numbers and charts so the first interaction is the choice itself

import { HowItWorks } from './HowItWorks.jsx'
import { RegionPicker } from './RegionPicker.jsx'

export function Landing({ onSelectRegion }) {
  return (
    <>
      <section className="relative max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <p className="text-ink-muted text-xs uppercase tracking-[0.3em] mb-6">
          Live grid carbon intensity
        </p>
        <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-6">
          Run your appliances <span className="text-clean">when the grid is green</span>
        </h1>
        <p className="text-lg text-ink-muted mb-10 max-w-xl mx-auto">
          Pick a region to see today's cleanest half hour and how much CO2 you can avoid by shifting a single cycle.
        </p>
        <div className="flex justify-center">
          <RegionPicker variant="hero" selected={null} onSelect={onSelectRegion} />
        </div>
      </section>
      <HowItWorks />
    </>
  )
}
