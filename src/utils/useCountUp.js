// react hook that smoothly interpolates from the previous target to the new target
// used on the savings number so it counts up when the user presses calculate

import { useEffect, useRef, useState } from 'react'

export function useCountUp(target, duration = 1200) {
  const [display, setDisplay] = useState(target)
  const prevTargetRef = useRef(target)

  useEffect(() => {
    const from = prevTargetRef.current
    prevTargetRef.current = target
    if (from === target) {
      setDisplay(target)
      return
    }

    let rafId
    let startTs

    function tick(ts) {
      if (!startTs) startTs = ts
      const elapsed = ts - startTs
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(from + (target - from) * eased)
      if (progress < 1) rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [target, duration])

  return display
}
