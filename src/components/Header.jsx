// sticky top navigation with the brand mark and a four state data indicator
// the pill disappears entirely when no region is selected so the landing view stays uncluttered

const STATUS_CONFIG = {
  idle:   { dot: 'bg-ink-muted', label: '',                    pulse: false },
  live:   { dot: 'bg-clean',     label: 'Live data',           pulse: true  },
  sample: { dot: 'bg-warn',      label: 'Sample data',         pulse: false },
  error:  { dot: 'bg-warn',      label: 'Sample (API error)',  pulse: false },
  none:   { dot: 'bg-dirty',     label: 'No open data',        pulse: false },
}

export function Header({ status, regionName }) {
  const conf = STATUS_CONFIG[status] ?? STATUS_CONFIG.idle
  const showPill = status !== 'idle' && conf.label

  return (
    <header className="sticky top-0 z-30 glass">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <LeafMark />
          <span className="font-display font-bold text-xl tracking-tight">GridShift</span>
        </div>
        {showPill && (
          <div className="flex items-center gap-2 text-xs text-ink-muted">
            <span className={`w-2 h-2 rounded-full ${conf.dot} ${conf.pulse ? 'animate-pulse' : ''}`} />
            <span>
              {conf.label}
              {regionName ? ` · ${regionName}` : ''}
            </span>
          </div>
        )}
      </div>
    </header>
  )
}

// small inline svg leaf used as the logo mark
function LeafMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2C7 4 3 8 3 14c0 4 3 7 7 7 6 0 11-5 11-12 0-2-1-5-2-7-3 2-5 3-7 3z" fill="#00FF88" fillOpacity="0.9" />
      <path d="M8 16l6-6" stroke="#0A0F0D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
