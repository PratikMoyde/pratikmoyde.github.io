import { useEffect, useState } from 'react'

type ParsedStat = {
  prefix: string
  target: number
  suffix: string
}

export function parseCountStat(value: string): ParsedStat | null {
  const match = value.match(/^(\D*)(\d+)(.*)$/)
  if (!match) return null
  const target = Number(match[2])
  if (!Number.isFinite(target)) return null
  return { prefix: match[1] ?? '', target, suffix: match[3] ?? '' }
}

export function useCountUp(
  target: number,
  active: boolean,
  reduced: boolean,
  durationMs = 600,
): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (reduced || !active) return

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs)
      setValue(Math.round(target * progress))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [active, durationMs, reduced, target])

  if (reduced || !active) return target
  return value
}
