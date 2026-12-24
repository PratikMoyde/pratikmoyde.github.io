export const REVEAL_OFFSET_PX = 8
export const DURATION_FAST_MS = 200
export const DURATION_BASE_MS = 400
export const DURATION_SLOW_MS = 600
export const DURATION_FAST_S = DURATION_FAST_MS / 1000
export const DURATION_BASE_S = DURATION_BASE_MS / 1000
export const DURATION_SLOW_S = DURATION_SLOW_MS / 1000
export const REVEAL_DURATION_S = DURATION_BASE_S
export const EASE_OUT = 'easeOut' as const
export const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)'

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function getRevealMotion(reduced: boolean) {
  if (reduced) {
    return {
      initial: false as const,
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
    }
  }

  return {
    initial: { opacity: 0, y: REVEAL_OFFSET_PX },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: REVEAL_DURATION_S, ease: EASE_OUT },
  }
}

export function getScrollBehavior(reduced: boolean): ScrollBehavior {
  return reduced ? 'auto' : 'smooth'
}

export function scrollToId(id: string, reduced: boolean): void {
  document.getElementById(id)?.scrollIntoView({
    behavior: getScrollBehavior(reduced),
    block: 'start',
  })
  window.history.replaceState(null, '', `#${id}`)
}
