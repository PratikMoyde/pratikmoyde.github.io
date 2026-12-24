import { useCallback, useEffect, useRef, useState } from 'react'
import { sectionIds, type SectionId } from '../data/nav'

const PROBE_VIEWPORT_RATIO = 0.3
const SCROLL_END_STABLE_FRAMES = 4
const SCROLL_END_MAX_MS = 3000

function navHeight(): number {
  const header = document.querySelector('header')
  if (header instanceof HTMLElement) return header.getBoundingClientRect().height
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-height')
  const parsed = Number.parseFloat(raw)
  return Number.isFinite(parsed) ? parsed * 16 : 64
}

function atPageBottom(): boolean {
  const scrollBottom = window.scrollY + window.innerHeight
  const pageHeight = document.documentElement.scrollHeight
  return scrollBottom >= pageHeight - 2
}

export function resolveActiveSection(): SectionId {
  if (window.scrollY <= 1) return 'hero'
  if (atPageBottom()) return 'contact'

  const probeY = navHeight() + window.innerHeight * PROBE_VIEWPORT_RATIO
  let active: SectionId = 'hero'

  for (const id of sectionIds) {
    const element = document.getElementById(id)
    if (!element) continue
    if (element.getBoundingClientRect().top <= probeY) {
      active = id
    }
  }

  return active
}

export function useActiveSection(enabled: boolean): {
  active: SectionId | ''
  activate: (id: SectionId) => void
} {
  const [active, setActive] = useState<SectionId | ''>(enabled ? 'hero' : '')
  const lockedRef = useRef(false)
  const unlockFrameRef = useRef(0)
  const unlockTimerRef = useRef(0)
  const scrollEndRef = useRef<(() => void) | null>(null)

  const clearUnlockWatch = useCallback(() => {
    if (unlockFrameRef.current) {
      window.cancelAnimationFrame(unlockFrameRef.current)
      unlockFrameRef.current = 0
    }
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current)
      unlockTimerRef.current = 0
    }
    if (scrollEndRef.current) {
      window.removeEventListener('scrollend', scrollEndRef.current)
      scrollEndRef.current = null
    }
  }, [])

  const releaseLock = useCallback(() => {
    clearUnlockWatch()
    lockedRef.current = false
    setActive(resolveActiveSection())
  }, [clearUnlockWatch])

  const activate = useCallback(
    (id: SectionId) => {
      lockedRef.current = true
      setActive(id)
      clearUnlockWatch()

      let lastY = window.scrollY
      let stableFrames = 0
      let sawScroll = false
      const startedAt = performance.now()

      const onScrollEnd = () => {
        releaseLock()
      }
      scrollEndRef.current = onScrollEnd
      window.addEventListener('scrollend', onScrollEnd)

      const tick = () => {
        const y = window.scrollY
        if (Math.abs(y - lastY) >= 1) {
          sawScroll = true
          stableFrames = 0
          lastY = y
        } else if (sawScroll) {
          stableFrames += 1
        }

        const elapsed = performance.now() - startedAt
        const settled = sawScroll && stableFrames >= SCROLL_END_STABLE_FRAMES
        const noMovement = !sawScroll && elapsed >= 160
        if (settled || noMovement) {
          releaseLock()
          return
        }

        if (elapsed >= SCROLL_END_MAX_MS && stableFrames >= SCROLL_END_STABLE_FRAMES) {
          releaseLock()
          return
        }

        unlockFrameRef.current = window.requestAnimationFrame(tick)
      }

      unlockFrameRef.current = window.requestAnimationFrame(tick)
      unlockTimerRef.current = window.setTimeout(() => {
        if (Math.abs(window.scrollY - lastY) < 1) {
          releaseLock()
          return
        }
        unlockTimerRef.current = window.setTimeout(releaseLock, 400)
      }, SCROLL_END_MAX_MS)
    },
    [clearUnlockWatch, releaseLock],
  )

  useEffect(() => {
    if (!enabled) {
      lockedRef.current = false
      clearUnlockWatch()
      return
    }

    let frame = 0

    const update = () => {
      frame = 0
      if (lockedRef.current) return
      setActive(resolveActiveSection())
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const observer = new ResizeObserver(onScroll)
    observer.observe(document.body)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      observer.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
      lockedRef.current = false
      clearUnlockWatch()
    }
  }, [enabled, clearUnlockWatch])

  return { active: enabled ? active : '', activate }
}
