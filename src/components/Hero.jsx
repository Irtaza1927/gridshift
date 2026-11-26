// hero section shown once a region is selected
// in the pre calculate state it shows only the appliance picker and a prominent calculate button
// after calculate is pressed it reveals the headline time, a live countdown, the count up savings
// number and a download impact card button

import { APPLIANCES } from '../utils/appliances.js'
import { ApplianceIcon } from './ApplianceIcon.jsx'
import { RegionPicker } from './RegionPicker.jsx'
import { CountdownBadge } from './CountdownBadge.jsx'
import { useCountUp } from '../utils/useCountUp.js'
import { downloadShareCard } from '../utils/shareCard.js'

export function Hero({
  region,
  onChangeRegion,
  cleanSlot,
  savingsGrams,
  selectedAppliance,
  onSelectAppliance,
  kwhInput,
  onKwhChange,
  onCalculate,
  isStale,
  hasCalculated,
  revealKey,
  sampleMode,
}) {
  const timeLabel = cleanSlot ? formatHourLabel(cleanSlot.from) : '--:--'

  function handleSubmit(e) {
    e.preventDefault()
    onCalculate()
  }

  function handleShare() {
    downloadShareCard({
      applianceLabel: selectedAppliance.label,
      timeLabel,
      savingsGrams,
      regionLabel: region?.label ?? 'UK',
    })
  }

  return (
    <section className="relative max-w-6xl mx-auto px-6 pt-10 pb-10 text-center">
      <div className="flex justify-center mb-6">
        <RegionPicker variant="inline" selected={region} onSelect={onChangeRegion} />
      </div>

      {sampleMode && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-warn/10 border border-warn/40 text-warn text-xs mb-6">
          Sample data. Live forecast for this region needs a paid provider.
        </div>
      )}

      {hasCalculated ? (
        <RevealedHeadline
          key={revealKey}
          applianceLabel={selectedAppliance.label}
          timeLabel={timeLabel}
          cleanSlot={cleanSlot}
          savingsGrams={savingsGrams}
          onShare={handleShare}
        />
      ) : (
        <PromptHeadline />
      )}

      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {APPLIANCES.map(app => {
          const active = app.id === selectedAppliance.id
          return (
            <button
              key={app.id}
              onClick={() => onSelectAppliance(app)}
              className={[
                'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition',
                active
                  ? 'border-clean bg-clean/10 text-clean'
                  : 'border-white/10 hover:border-white/30 text-ink',
              ].join(' ')}
            >
              <ApplianceIcon id={app.id} />
              <span>{app.label}</span>
              <span className="text-ink-muted">{app.kwh} kWh</span>
            </button>
          )
        })}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-3 justify-center flex-wrap">
        <label htmlFor="kwh-input" className="text-sm text-ink-muted">
          Your appliance power
        </label>
        <input
          id="kwh-input"
          type="number"
          min="0"
          step="0.1"
          inputMode="decimal"
          value={kwhInput}
          onChange={e => onKwhChange(e.target.value)}
          className="w-24 px-3 py-2 rounded-lg bg-surface border border-white/10 focus:border-clean focus:outline-none text-center text-sm tabular-nums"
        />
        <span className="text-sm text-ink-muted">kWh</span>
        <button
          type="submit"
          className={[
            'rounded-lg font-semibold transition',
            hasCalculated ? 'px-5 py-2 text-sm' : 'px-7 py-3 text-base',
            !hasCalculated || isStale
              ? 'bg-clean text-canvas hover:brightness-110 shadow-[0_0_20px_rgba(0,255,136,0.35)] animate-pulse'
              : 'bg-surface text-ink-muted border border-white/10 hover:border-white/30',
          ].join(' ')}
        >
          Calculate
        </button>
      </form>
      <p className="text-xs text-ink-muted mt-3">
        {hasCalculated
          ? isStale
            ? 'Press Calculate to apply your custom power rating.'
            : 'Change the number and press Calculate to recalculate savings.'
          : 'Pick an appliance, set its power, then press Calculate.'}
      </p>
    </section>
  )
}

// large pre calculate prompt, shown until the user presses the calculate button for the first time
function PromptHeadline() {
  return (
    <>
      <p className="text-ink-muted text-xs uppercase tracking-[0.3em] mb-6">
        Ready when you are
      </p>
      <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-4">
        Let's find your <span className="text-clean">green hour</span>
      </h1>
      <p className="text-lg md:text-xl text-ink-muted mb-10 max-w-xl mx-auto">
        Pick the appliance you want to run today, set its power rating, then press Calculate to see the cleanest half hour.
      </p>
    </>
  )
}

// post calculate headline with the huge time, live countdown, count up savings and share button
// a reveal animation runs on mount via the reveal-in class defined in index.css
function RevealedHeadline({ applianceLabel, timeLabel, cleanSlot, savingsGrams, onShare }) {
  const displaySavings = useCountUp(savingsGrams, 1200)
  return (
    <div className="reveal-in">
      <p className="text-ink-muted text-xs uppercase tracking-[0.3em] mb-6">
        The greenest moment to power on today
      </p>
      <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-4">
        Run your <span className="text-clean">{applianceLabel.toLowerCase()}</span> at
      </h1>
      <div className="font-display font-bold text-7xl md:text-[9rem] text-clean mb-3 tabular-nums drop-shadow-[0_0_30px_rgba(0,255,136,0.35)]">
        {timeLabel}
      </div>
      <div className="mb-6">
        <CountdownBadge targetIso={cleanSlot?.from} />
      </div>
      <p className="text-lg md:text-2xl text-ink-muted mb-6">
        Save <span className="text-ink font-semibold tabular-nums">{Math.round(displaySavings)} g CO2</span> versus running at the dirtiest hour
      </p>
      <button
        onClick={onShare}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 hover:border-clean text-ink-muted hover:text-clean text-sm transition mb-10"
      >
        <DownloadIcon />
        Download impact card
      </button>
    </div>
  )
}

// small inline svg down arrow icon used on the share button
function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="M8 11l4 4 4-4" />
      <path d="M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4" />
    </svg>
  )
}

// turns an iso timestamp into a human readable hour and minute such as 2:30 PM
function formatHourLabel(iso) {
  const d = new Date(iso)
  let h = d.getHours()
  const m = d.getMinutes()
  const suffix = h >= 12 ? 'PM' : 'AM'
  h = h % 12
  if (h === 0) h = 12
  const mm = m.toString().padStart(2, '0')
  return `${h}:${mm} ${suffix}`
}
