// three step horizontal explainer that walks a first time visitor through using the app

export function HowItWorks() {
  const steps = [
    {
      n: '1',
      title: 'Enter your postcode',
      body: 'We pull the live 48 hour forecast for your local grid region from the NESO Carbon Intensity API.',
    },
    {
      n: '2',
      title: 'See the green window',
      body: 'The 3D chart highlights the half hour when the grid is cleanest over the next day.',
    },
    {
      n: '3',
      title: 'Run appliances then',
      body: 'Shift high power loads into that window and cut emissions per cycle, without changing habits.',
    },
  ]

  return (
    <section className="max-w-6xl mx-auto px-6 mt-20">
      <h2 className="font-display text-xs uppercase tracking-[0.3em] text-ink-muted mb-6">
        How it works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map(s => (
          <div key={s.n} className="glass rounded-xl p-6">
            <div className="font-display text-5xl text-clean/80 mb-3">{s.n}</div>
            <div className="font-display font-semibold text-xl mb-2">{s.title}</div>
            <div className="text-ink-muted text-sm leading-relaxed">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
