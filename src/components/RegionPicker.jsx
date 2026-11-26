// region selector grouped by data availability
// supports two visual variants, a prominent hero card on the landing page
// and a compact inline chip shown above the hero once a region is selected

import { useEffect, useRef, useState } from 'react'
import { REGIONS, REGION_GROUPS, REGION_STATUS } from '../utils/regions.js'

const STATUS_DOT = {
  [REGION_STATUS.LIVE]:   'bg-clean',
  [REGION_STATUS.SAMPLE]: 'bg-warn',
  [REGION_STATUS.NONE]:   'bg-dirty',
}

const STATUS_LABEL = {
  [REGION_STATUS.LIVE]:   'Live',
  [REGION_STATUS.SAMPLE]: 'Needs paid API',
  [REGION_STATUS.NONE]:   'No open data',
}

export function RegionPicker({ selected, onSelect, variant = 'inline' }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function pick(region) {
    onSelect(region)
    setOpen(false)
  }

  const triggerClass =
    variant === 'hero'
      ? 'w-full max-w-md flex items-center justify-between px-5 py-4 rounded-xl bg-surface border border-white/10 hover:border-clean/60 transition text-left'
      : 'flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/30 text-xs transition'

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button onClick={() => setOpen(v => !v)} className={triggerClass}>
        {selected ? (
          <span className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${STATUS_DOT[selected.status]}`} />
            <span className={variant === 'hero' ? 'font-display text-lg' : ''}>{selected.label}</span>
            <span className="text-ink-muted text-xs">{STATUS_LABEL[selected.status]}</span>
          </span>
        ) : (
          <span className={variant === 'hero' ? 'font-display text-lg text-ink-muted' : 'text-ink-muted'}>
            Select a region
          </span>
        )}
        <Chevron />
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-80 max-h-96 overflow-y-auto rounded-xl glass shadow-2xl z-40 p-2">
          {REGION_GROUPS.map(group => (
            <div key={group.id} className="mb-2 last:mb-0">
              <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-ink-muted border-b border-white/5">
                {group.label}
              </div>
              {REGIONS.filter(r => r.group === group.id).map(r => (
                <button
                  key={r.id}
                  onClick={() => pick(r)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 text-left text-sm"
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${STATUS_DOT[r.status]}`} />
                    <span>{r.label}</span>
                  </span>
                  <span className="text-xs text-ink-muted">{STATUS_LABEL[r.status]}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// small chevron glyph used at the right edge of the trigger button
function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2 opacity-60" aria-hidden="true">
      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
