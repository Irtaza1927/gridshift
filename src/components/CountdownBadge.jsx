// small live updating pill that shows how far away the clean window is
// refreshes every thirty seconds so the app feels alive while the user looks at it

import { useEffect, useState } from 'react'

export function CountdownBadge({ targetIso }) {
  const [label, setLabel] = useState(() => formatCountdown(targetIso))

  useEffect(() => {
    if (!targetIso) return
    setLabel(formatCountdown(targetIso))
    const id = setInterval(() => setLabel(formatCountdown(targetIso)), 30000)
    return () => clearInterval(id)
  }, [targetIso])

  if (!targetIso || !label) return null

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-clean/10 border border-clean/30 text-clean text-sm">
      <span className="w-2 h-2 rounded-full bg-clean animate-pulse" />
      <span>{label}</span>
    </div>
  )
}

// returns a human friendly phrase for how far the target time is from right now
// examples, "Right now!", "In 42 min", "In 2h 14m", "Started 5 min ago"
function formatCountdown(targetIso) {
  if (!targetIso) return ''
  const diffMs = new Date(targetIso).getTime() - Date.now()
  if (diffMs < 0) {
    const absMin = Math.floor(-diffMs / 60000)
    if (absMin < 30) return 'Clean window is now'
    return `Clean window started ${absMin} min ago`
  }
  const totalMin = Math.floor(diffMs / 60000)
  if (totalMin <= 1) return 'Starts in under a minute'
  if (totalMin < 60) return `Starts in ${totalMin} min`
  const hours = Math.floor(totalMin / 60)
  const mins = totalMin % 60
  return `Starts in ${hours}h ${mins}m`
}
