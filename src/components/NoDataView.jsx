// empty state shown when a region has no public carbon intensity forecast api
// explains the gap honestly instead of showing fabricated numbers

import { RegionPicker } from './RegionPicker.jsx'

export function NoDataView({ region, onChangeRegion }) {
  return (
    <section className="max-w-2xl mx-auto px-6 pt-16 text-center">
      <div className="glass rounded-2xl p-10">
        <div className="w-14 h-14 rounded-full bg-dirty/10 border border-dirty/30 flex items-center justify-center mx-auto mb-6 text-dirty text-2xl font-bold">
          !
        </div>
        <h2 className="font-display font-bold text-3xl mb-4">
          No open data for {region.country}
        </h2>
        <p className="text-ink-muted leading-relaxed mb-8">
          {region.provider}. As of 2026 there is no fully open carbon intensity forecast API for this grid. GridShift's architecture supports any region whose operator publishes an open feed. Making this data public is itself a climate action.
        </p>
        <div className="flex justify-center">
          <RegionPicker variant="hero" selected={region} onSelect={onChangeRegion} />
        </div>
      </div>
    </section>
  )
}
