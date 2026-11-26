// three glass cards that summarize the cleanest, dirtiest and savings numbers for the day

export function ImpactStrip({ cleanSlot, dirtySlot, savingsGrams, applianceLabel }) {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card
        tone="clean"
        label="Cleanest half hour"
        time={cleanSlot ? formatRange(cleanSlot) : '--'}
        value={cleanSlot ? `${Math.round(cleanSlot.intensity)} g` : '--'}
        subtext="per kWh"
      />
      <Card
        tone="dirty"
        label="Dirtiest half hour"
        time={dirtySlot ? formatRange(dirtySlot) : '--'}
        value={dirtySlot ? `${Math.round(dirtySlot.intensity)} g` : '--'}
        subtext="per kWh"
      />
      <Card
        tone="primary"
        label={`${applianceLabel} savings`}
        time="Shift to the cleanest window"
        value={`${Math.round(savingsGrams)} g`}
        subtext="CO2 avoided per cycle"
      />
    </section>
  )
}

// a single rounded glass card with a colored accent bar on the left edge
function Card({ tone, label, time, value, subtext }) {
  const accent =
    tone === 'clean' ? 'bg-clean' : tone === 'dirty' ? 'bg-dirty' : 'bg-white'
  return (
    <div className="relative glass rounded-xl p-5 overflow-hidden">
      <div className={`absolute left-0 top-0 h-full w-1 ${accent}`} />
      <div className="text-xs uppercase tracking-widest text-ink-muted mb-2">{label}</div>
      <div className="font-display font-bold text-3xl text-ink">{value}</div>
      <div className="text-sm text-ink-muted mt-1">{subtext}</div>
      <div className="text-sm text-ink-muted mt-3">{time}</div>
    </div>
  )
}

// returns a "hh:mm to hh:mm" string for the slot's half hour window
function formatRange(slot) {
  const f = new Date(slot.from)
  const t = new Date(slot.to)
  return `${two(f.getHours())}:${two(f.getMinutes())} to ${two(t.getHours())}:${two(t.getMinutes())}`
}

// pads a single digit number with a leading zero so time strings line up
function two(n) {
  return n.toString().padStart(2, '0')
}
