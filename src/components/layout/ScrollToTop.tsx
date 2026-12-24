import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getScrollBehavior } from '../../lib/motion'

const positions = new Map<string, number>()
const RESTORE_TIMEOUT_MS = 1000

function maxScrollY(): number {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
}

function restoreScrollY(target: number, onDone: (y: number) => void): () => void {
  const start = performance.now()
  let frame = 0
  let cancelled = false

  const attempt = () => {
    if (cancelled) return
    const ready = maxScrollY() + 1 >= target
    if (ready || performance.now() - start >= RESTORE_TIMEOUT_MS) {
      const y = Math.min(target, maxScrollY())
      window.scrollTo({ top: y, left: 0, behavior: 'instant' })
      onDone(y)
      return
    }
    frame = window.requestAnimationFrame(attempt)
  }

  attempt()
  return () => {
    cancelled = true
    if (frame) window.cancelAnimationFrame(frame)
  }
}

function isRouteChangingAnchor(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  const anchor = target.closest('a')
  if (!(anchor instanceof HTMLAnchorElement)) return false
  if (anchor.target && anchor.target !== '_self') return false
  if (anchor.hasAttribute('download')) return false
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return false
  try {
    const url = new URL(anchor.href, window.location.href)
    if (url.origin !== window.location.origin) return false
    return url.pathname !== window.location.pathname
  } catch {
    return false
  }
}

export function ScrollToTop() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const reduced = usePrefersReducedMotion()
  const previousKeyRef = useRef(location.key)
  const keyRef = useRef(location.key)
  const lastYRef = useRef(0)
  const ignoreScrollRef = useRef(false)

  useLayoutEffect(() => {
    keyRef.current = location.key
  }, [location.key])

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useLayoutEffect(() => {
    const saveCurrent = () => {
      lastYRef.current = window.scrollY
      positions.set(keyRef.current, window.scrollY)
    }

    const onScroll = () => {
      if (ignoreScrollRef.current) return
      saveCurrent()
    }

    const onClickCapture = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!isRouteChangingAnchor(event.target)) return
      saveCurrent()
      ignoreScrollRef.current = true
    }

    const onPopState = () => {
      ignoreScrollRef.current = true
    }

    lastYRef.current = window.scrollY
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onClickCapture, true)
    window.addEventListener('popstate', onPopState)
    return () => {
      if (!ignoreScrollRef.current) {
        positions.set(keyRef.current, lastYRef.current)
      }
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onClickCapture, true)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  useLayoutEffect(() => {
    const previousKey = previousKeyRef.current
    if (previousKey !== location.key && !positions.has(previousKey)) {
      positions.set(previousKey, lastYRef.current)
    }
    previousKeyRef.current = location.key

    const { pathname, hash, key } = location

    const unlock = () => {
      ignoreScrollRef.current = false
      lastYRef.current = window.scrollY
      positions.set(key, window.scrollY)
    }

    if (navigationType === 'POP' && pathname === '/') {
      const saved = positions.get(key)
      if (typeof saved === 'number') {
        lastYRef.current = saved
        const cancel = restoreScrollY(saved, (y) => {
          lastYRef.current = y
          positions.set(key, y)
          ignoreScrollRef.current = false
        })
        return () => {
          cancel()
        }
      }
    }

    if (hash && pathname === '/') {
      const id = decodeURIComponent(hash.replace(/^#/, ''))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: getScrollBehavior(reduced),
          block: 'start',
        })
        ignoreScrollRef.current = false
      })
      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    lastYRef.current = 0
    positions.set(key, 0)
    unlock()
    return undefined
  }, [location, navigationType, reduced])

  return null
}
