import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { contactCopy } from '../../data/copy'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { CountryOption } from '../../lib/phone'
import { CountryFlag } from './CountryFlag'

type CountrySelectProps = {
  countries: CountryOption[]
  selected: string
  suggested: string
  labelledBy: string
  listId: string
  onSelect: (iso: string) => void
  onClose: () => void
}

const MOBILE_QUERY = '(max-width: 639px)'

function fold(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
}

function matchScore(country: CountryOption, query: string): number | null {
  const needle = fold(query).replace(/^\+/, '').trim()
  if (!needle) return 0

  const name = fold(country.name)
  const iso = country.iso.toLowerCase()
  const dial = country.callingCode
  const words = name.split(/[^a-z0-9]+/).filter(Boolean)
  const numeric = /^\d+$/.test(needle)

  if (iso === needle || dial === needle || name.startsWith(needle) || iso.startsWith(needle) || dial.startsWith(needle)) {
    return 0
  }
  if (words.some((word) => word.startsWith(needle))) return 1
  if (numeric && (dial.includes(needle) || iso.includes(needle))) return 2
  return null
}

function isMobileViewport(): boolean {
  return window.matchMedia(MOBILE_QUERY).matches
}

export function CountrySelect({
  countries,
  selected,
  suggested,
  labelledBy,
  listId,
  onSelect,
  onClose,
}: CountrySelectProps) {
  const copy = contactCopy.form
  const reduced = usePrefersReducedMotion()
  const searchId = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const typeaheadRef = useRef('')
  const typeaheadTimer = useRef<number>(0)
  const [query, setQuery] = useState('')
  const [activeIso, setActiveIso] = useState(selected)
  const [mobile, setMobile] = useState(() =>
    typeof window === 'undefined' ? false : isMobileViewport(),
  )
  const [sheetMaxHeight, setSheetMaxHeight] = useState<string | undefined>()
  const [popoverStyle, setPopoverStyle] = useState<{
    top: number
    left: number
    width: number
    maxHeight: number
  }>()

  const filtered = useMemo(() => {
    const scored = countries
      .map((country) => ({ country, score: matchScore(country, query) }))
      .filter((entry): entry is { country: CountryOption; score: number } => entry.score !== null)
      .sort((a, b) => a.score - b.score || a.country.name.localeCompare(b.country.name, 'en'))
      .map((entry) => entry.country)

    if (query.trim()) return scored

    const suggestedCountry = scored.find((country) => country.iso === suggested)
    const rest = scored.filter((country) => country.iso !== suggested)
    return suggestedCountry ? [suggestedCountry, ...rest] : scored
  }, [countries, query, suggested])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const updateViewport = () => {
      const nextMobile = isMobileViewport()
      setMobile(nextMobile)
      const viewport = window.visualViewport
      if (!viewport || !nextMobile) {
        setSheetMaxHeight(undefined)
      } else {
        setSheetMaxHeight(`${Math.round(viewport.height * 0.92)}px`)
      }

      if (nextMobile) {
        setPopoverStyle(undefined)
        return
      }

      const trigger = document.getElementById(labelledBy)
      const anchor = trigger?.closest('.phone-field') ?? trigger
      if (!(anchor instanceof HTMLElement)) return
      const rect = anchor.getBoundingClientRect()
      const width = Math.min(Math.max(rect.width, 280), window.innerWidth - 16)
      const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8)
      const gap = 8
      const spaceBelow = window.innerHeight - rect.bottom - gap - 8
      const spaceAbove = rect.top - gap - 8
      const preferred = Math.min(448, window.innerHeight - 32)
      const openUp = spaceBelow < Math.min(preferred, 280) && spaceAbove > spaceBelow
      const maxHeight = Math.max(160, Math.min(preferred, openUp ? spaceAbove : spaceBelow))
      const top = openUp ? Math.max(8, rect.top - gap - maxHeight) : rect.bottom + gap
      setPopoverStyle({ top, left, width, maxHeight })
    }

    updateViewport()
    window.visualViewport?.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('scroll', updateViewport)
    window.addEventListener('resize', updateViewport)
    window.addEventListener('scroll', updateViewport, true)

    return () => {
      document.body.style.overflow = previousOverflow
      window.visualViewport?.removeEventListener('resize', updateViewport)
      window.visualViewport?.removeEventListener('scroll', updateViewport)
      window.removeEventListener('resize', updateViewport)
      window.removeEventListener('scroll', updateViewport, true)
    }
  }, [labelledBy])

  useEffect(() => {
    const focusTarget = () => {
      if (isMobileViewport()) listRef.current?.focus()
      else searchRef.current?.focus()
    }
    focusTarget()
    const frame = window.requestAnimationFrame(focusTarget)
    const timer = window.setTimeout(focusTarget, 0)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [mobile])

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (rootRef.current?.contains(target)) return
      const trigger = document.getElementById(labelledBy)
      if (trigger?.contains(target)) return
      onClose()
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [labelledBy, onClose])

  useEffect(() => {
    const active = document.getElementById(`${listId}-${activeIso}`)
    active?.scrollIntoView({ block: 'nearest' })
  }, [activeIso, listId])

  useEffect(() => {
    return () => {
      window.clearTimeout(typeaheadTimer.current)
    }
  }, [])

  const moveActive = (direction: 1 | -1 | 'home' | 'end') => {
    if (filtered.length === 0) return
    const current = filtered.findIndex((country) => country.iso === activeIso)
    const nextIndex =
      direction === 'home'
        ? 0
        : direction === 'end'
          ? filtered.length - 1
          : current < 0
            ? direction === 1
              ? 0
              : filtered.length - 1
            : (current + direction + filtered.length) % filtered.length
    const iso = filtered[nextIndex]?.iso
    if (iso) setActiveIso(iso)
  }

  const selectActive = () => {
    if (filtered.some((country) => country.iso === activeIso)) {
      onSelect(activeIso)
      return
    }
    const first = filtered[0]
    if (first) onSelect(first.iso)
  }

  const onTypeahead = (key: string) => {
    typeaheadRef.current = `${typeaheadRef.current}${fold(key)}`
    window.clearTimeout(typeaheadTimer.current)
    typeaheadTimer.current = window.setTimeout(() => {
      typeaheadRef.current = ''
    }, 500)

    const needle = typeaheadRef.current
    const match = filtered.find((country) => fold(country.name).startsWith(needle))
    if (match) setActiveIso(match.iso)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      moveActive(1)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      moveActive(-1)
      return
    }
    if (event.key === 'Home') {
      event.preventDefault()
      moveActive('home')
      return
    }
    if (event.key === 'End') {
      event.preventDefault()
      moveActive('end')
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      selectActive()
      return
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.currentTarget === searchRef.current) return
      event.preventDefault()
      onTypeahead(event.key)
    }
  }

  const activeId = filtered.some((country) => country.iso === activeIso)
    ? `${listId}-${activeIso}`
    : undefined

  const panel = (
    <div
      ref={rootRef}
      className={`phone-country-layer${reduced ? ' is-reduced' : ''}${mobile ? ' is-mobile' : ''}`}
    >
      <div
        className="phone-country-backdrop"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        className="phone-country-panel"
        style={
          mobile
            ? sheetMaxHeight
              ? { maxHeight: sheetMaxHeight }
              : undefined
            : popoverStyle
              ? {
                  top: popoverStyle.top,
                  left: popoverStyle.left,
                  width: popoverStyle.width,
                  maxHeight: popoverStyle.maxHeight,
                }
              : undefined
        }
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <div className="phone-country-search">
          <label htmlFor={searchId} className="sr-only">
            {copy.phoneSearch}
          </label>
          <input
            ref={searchRef}
            id={searchId}
            type="search"
            value={query}
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={copy.phoneSearch}
            autoFocus={!mobile}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            className="field-input"
            onChange={(event) => {
              const next = event.target.value
              setQuery(next)
              const first = countries
                .map((country) => ({ country, score: matchScore(country, next) }))
                .filter((entry) => entry.score !== null)
                .sort(
                  (a, b) =>
                    (a.score ?? 0) - (b.score ?? 0) ||
                    a.country.name.localeCompare(b.country.name, 'en'),
                )[0]
              if (first) setActiveIso(first.country.iso)
            }}
            onKeyDown={onKeyDown}
          />
        </div>

        <div
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={copy.phoneList}
          aria-activedescendant={activeId}
          className="phone-country-list"
          onKeyDown={onKeyDown}
        >
          {filtered.length === 0 ? (
            <p className="phone-country-empty">{copy.phoneEmpty}</p>
          ) : (
            filtered.map((country, index) => {
              const showSuggested = !query.trim() && index === 0 && country.iso === suggested
              const selectedOption = country.iso === selected
              const active = country.iso === activeIso
              return (
                <div key={country.iso}>
                  {showSuggested ? (
                    <p className="phone-country-group">{copy.phoneSuggested}</p>
                  ) : null}
                  <div
                    id={`${listId}-${country.iso}`}
                    role="option"
                    aria-selected={selectedOption}
                    className={`phone-country-option${active ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveIso(country.iso)}
                    onClick={() => onSelect(country.iso)}
                  >
                    <CountryFlag key={country.iso} iso={country.iso} />
                    <span className="phone-country-name">{country.name}</span>
                    <span className="phone-country-dial">+{country.callingCode}</span>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(panel, document.body)
}
