import { ChevronDown } from 'lucide-react'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
} from 'react'
import { contactCopy } from '../../data/copy'
import { getVisitorCountry } from '../../lib/geo'
import {
  caretFromDigitIndex,
  detectDefaultCountry,
  digitIndexFromCaret,
  formatAsYouType,
  getCountryList,
  getCountryMeta,
  getExamplePlaceholder,
  parseInternationalInput,
  sanitizePhoneInput,
} from '../../lib/phone'
import { CountryFlag } from './CountryFlag'
import { CountrySelect } from './CountrySelect'

export type PhoneFieldProps = {
  id: string
  country: string
  value: string
  disabled?: boolean
  invalid?: boolean
  describedBy?: string
  onCountryChange: (iso: string) => void
  onValueChange: (value: string) => void
  onBlur: () => void
}

export function PhoneField({
  id,
  country,
  value,
  disabled = false,
  invalid = false,
  describedBy,
  onCountryChange,
  onValueChange,
  onBlur,
}: PhoneFieldProps) {
  const copy = contactCopy.form
  const hintId = `${id}-hint`
  const triggerId = `${id}-country`
  const rootRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const userTouchedRef = useRef(false)
  const geoAppliedRef = useRef(false)
  const mountedRef = useRef(true)
  const valueRef = useRef(value)
  const onCountryChangeRef = useRef(onCountryChange)
  const [open, setOpen] = useState(false)
  const countries = getCountryList()
  const suggested = detectDefaultCountry()
  const meta = getCountryMeta(country) ?? getCountryMeta('IN')
  const placeholder = getExamplePlaceholder(country)
  const labelId = useId()

  useEffect(() => {
    valueRef.current = value
    onCountryChangeRef.current = onCountryChange
  }, [value, onCountryChange])

  useEffect(() => {
    mountedRef.current = true
    const controller = new AbortController()
    const root = rootRef.current
    const form = root?.closest('form') ?? null
    const section = document.getElementById('contact') ?? root
    let triggered = false
    let observer: IntersectionObserver | undefined

    const applyDetected = (code: string | null) => {
      if (!code || !mountedRef.current || geoAppliedRef.current) return
      if (userTouchedRef.current) return
      if ((inputRef.current?.value ?? valueRef.current).trim() !== '') return
      geoAppliedRef.current = true
      onCountryChangeRef.current(code)
    }

    const startDetection = () => {
      if (triggered) return
      triggered = true
      observer?.disconnect()
      form?.removeEventListener('focusin', startDetection)
      void getVisitorCountry(controller.signal).then(applyDetected)
    }

    if (section) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) startDetection()
        },
        { rootMargin: '600px', threshold: 0 },
      )
      observer.observe(section)
    }

    form?.addEventListener('focusin', startDetection)
    if (form?.contains(document.activeElement)) startDetection()

    return () => {
      mountedRef.current = false
      controller.abort()
      observer?.disconnect()
      form?.removeEventListener('focusin', startDetection)
    }
  }, [])

  const markTouched = () => {
    userTouchedRef.current = true
  }

  const applyNational = (nextCountry: string, raw: string, caretDigits: number) => {
    const sanitized = sanitizePhoneInput(raw)
    if (sanitized.trim().startsWith('+')) {
      const parsed = parseInternationalInput(sanitized, nextCountry)
      if (parsed) {
        markTouched()
        onCountryChange(parsed.country)
        onValueChange(parsed.national)
        requestAnimationFrame(() => {
          const node = inputRef.current
          if (!node) return
          const nextCaret = caretFromDigitIndex(parsed.national, parsed.national.replace(/\D/g, '').length)
          node.setSelectionRange(nextCaret, nextCaret)
        })
        return
      }
    }

    const formatted = formatAsYouType(nextCountry, sanitized)
    onValueChange(formatted)
    requestAnimationFrame(() => {
      const node = inputRef.current
      if (!node) return
      const nextCaret = caretFromDigitIndex(formatted, caretDigits)
      node.setSelectionRange(nextCaret, nextCaret)
    })
  }

  const onInput = (event: FormEvent<HTMLInputElement>) => {
    markTouched()
    const node = event.currentTarget
    const caret = node.selectionStart ?? node.value.length
    const digits = digitIndexFromCaret(node.value, caret)
    applyNational(country, node.value, digits)
  }

  const onPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = event.clipboardData.getData('text')
    if (!pasted) return
    event.preventDefault()
    markTouched()
    const node = event.currentTarget
    const start = node.selectionStart ?? node.value.length
    const end = node.selectionEnd ?? node.value.length
    const next = `${node.value.slice(0, start)}${pasted}${node.value.slice(end)}`
    applyNational(country, next, next.replace(/\D/g, '').length)
  }

  const closePicker = () => {
    setOpen(false)
    document.getElementById(triggerId)?.focus()
  }

  return (
    <div ref={rootRef}>
      <label id={labelId} htmlFor={id} className="mb-1.5 block text-[length:var(--text-sm)] text-fg">
        {copy.phone}
      </label>
      <div
        className={`phone-field${invalid ? ' is-invalid' : ''}${disabled ? ' is-disabled' : ''}`}
      >
        <button
          id={triggerId}
          type="button"
          className="phone-country-btn"
          disabled={disabled}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${id}-country-list` : undefined}
          aria-autocomplete="list"
          aria-label={`${copy.phoneCountry}: ${meta?.name ?? country} +${meta?.callingCode ?? ''}`}
          onClick={() => setOpen((current) => !current)}
        >
          <CountryFlag key={country} iso={country} />
          <span>+{meta?.callingCode ?? ''}</span>
          <ChevronDown aria-hidden="true" className="phone-country-chevron" />
        </button>
        <input
          ref={inputRef}
          id={id}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          disabled={disabled}
          value={value}
          placeholder={placeholder}
          aria-invalid={invalid ? true : undefined}
          aria-describedby={describedBy ? `${hintId} ${describedBy}` : hintId}
          className="phone-input"
          onInput={onInput}
          onPaste={onPaste}
          onBlur={onBlur}
        />
      </div>
      <p id={hintId} className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-muted">
        {copy.phoneHint}
      </p>
      {open ? (
        <CountrySelect
          countries={countries}
          selected={country}
          suggested={suggested}
          labelledBy={triggerId}
          listId={`${id}-country-list`}
          onSelect={(iso) => {
            markTouched()
            onCountryChange(iso)
            if (value.trim()) onValueChange(formatAsYouType(iso, value))
            closePicker()
          }}
          onClose={closePicker}
        />
      ) : null}
    </div>
  )
}
