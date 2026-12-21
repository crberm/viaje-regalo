import { useEffect, useState } from 'react'

export interface Remaining {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function compute(target: number): Remaining {
  const ms = Math.max(0, target - Date.now())
  const total = Math.floor(ms / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: ms === 0,
  }
}

/** Cuenta atrás calculada siempre a partir de la fecha objetivo (no se desfasa). */
export function useCountdown(targetIso: string): Remaining {
  const target = new Date(targetIso).getTime()
  const [remaining, setRemaining] = useState(() => compute(target))
  useEffect(() => {
    const tick = () => setRemaining(compute(target))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [target])
  return remaining
}
