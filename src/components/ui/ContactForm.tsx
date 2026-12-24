import { lazy, Suspense, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { contactCopy } from '../../data/copy'
import { profile, profileMailto, profileText } from '../../data/profile'
import {
  contactFieldErrors,
  contactFormSchema,
  type ContactFieldErrors,
} from '../../lib/validation'
import { submitContactForm, web3formsAccessKey } from '../../lib/web3forms'

const PhoneField = lazy(() =>
  import('./PhoneField').then((module) => ({ default: module.PhoneField })),
)

function PhoneFieldFallback() {
  const copy = contactCopy.form
  return (
    <div>
      <p className="mb-1.5 block text-[length:var(--text-sm)] text-fg">{copy.phone}</p>
      <div className="phone-field is-disabled">
        <span className="phone-country-btn" aria-hidden="true">
          +91
        </span>
        <span className="phone-input" />
      </div>
      <p className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-muted">{copy.phoneHint}</p>
    </div>
  )
}

const RATE_LIMIT_MS = 30_000
const RATE_LIMIT_KEY = 'portfolio-contact-last-submit'

type FormStatus = 'idle' | 'success' | 'error' | 'rate-limited' | 'missing-key'

function lastSubmitAt(): number {
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_KEY)
    const value = raw ? Number(raw) : 0
    return Number.isFinite(value) ? value : 0
  } catch {
    return 0
  }
}

function markSubmitted() {
  try {
    sessionStorage.setItem(RATE_LIMIT_KEY, String(Date.now()))
  } catch {
    /* ignore quota / private mode */
  }
}

function MailtoLink() {
  const mailto = profileMailto()
  const email = profileText(profile.email)
  if (!mailto || !email) return null

  return (
    <a className="inline-flex min-h-11 items-center text-accent" href={mailto}>
      {email}
    </a>
  )
}

export function ContactForm() {
  const formId = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const submittingRef = useRef(false)
  const mountedRef = useRef(true)
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [submitting, setSubmitting] = useState(false)
  const [phone, setPhone] = useState('')
  const [phoneCountry, setPhoneCountry] = useState('IN')
  const countryTouchedRef = useRef(false)
  const accessKey = web3formsAccessKey()
  const mailto = profileMailto()
  const copy = contactCopy.form

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    void import('../../lib/phone').then(({ detectDefaultCountry }) => {
      if (!mountedRef.current || countryTouchedRef.current) return
      setPhoneCountry(detectDefaultCountry())
    })
  }, [])

  if (!accessKey) {
    return (
      <div>
        <p className="m-0 text-[length:var(--text-sm)] text-muted">{copy.missingKey}</p>
        <div className="mt-3">
          <MailtoLink />
        </div>
      </div>
    )
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submittingRef.current) return

    const form = event.currentTarget
    const botField = form.elements.namedItem('botcheck')
    const botcheck = botField instanceof HTMLInputElement && botField.checked

    if (botcheck) {
      form.reset()
      setPhone('')
      setErrors({})
      setStatus('success')
      return
    }

    if (Date.now() - lastSubmitAt() < RATE_LIMIT_MS) {
      setStatus('rate-limited')
      return
    }

    const data = new FormData(form)
    const parsed = await contactFormSchema.safeParseAsync({
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      phone,
      phoneCountry,
      message: String(data.get('message') ?? ''),
    })

    if (!parsed.success) {
      const nextErrors = contactFieldErrors(parsed.error)
      setErrors(nextErrors)
      setStatus('idle')
      const first = (['name', 'email', 'phone', 'message'] as const).find((field) => nextErrors[field])
      if (first) {
        const field = form.elements.namedItem(first)
        if (field instanceof HTMLElement) field.focus()
      }
      return
    }

    let phoneE164: string | undefined
    let phoneInternational: string | undefined
    if (parsed.data.phone) {
      const { validatePhone } = await import('../../lib/phone')
      const phoneResult = validatePhone(parsed.data.phoneCountry, parsed.data.phone)
      phoneE164 = phoneResult.e164
      phoneInternational = phoneResult.international
    }

    submittingRef.current = true
    setErrors({})
    setSubmitting(true)
    setStatus('idle')

    try {
      const result = await submitContactForm({
        ...parsed.data,
        botcheck: false,
        phoneE164,
        phoneInternational,
      })

      if (!mountedRef.current) return

      if (!result.ok) {
        setStatus('error')
        return
      }

      markSubmitted()
      form.reset()
      setPhone('')
      setStatus('success')
    } catch {
      if (mountedRef.current) setStatus('error')
    } finally {
      submittingRef.current = false
      if (mountedRef.current) setSubmitting(false)
    }
  }

  const nameId = `${formId}-name`
  const emailId = `${formId}-email`
  const phoneId = `${formId}-phone`
  const messageId = `${formId}-message`
  const botId = `${formId}-botcheck`

  const validatePhoneField = async () => {
    if (!phone.trim()) {
      setErrors((current) => {
        if (!current.phone) return current
        const next = { ...current }
        delete next.phone
        return next
      })
      return
    }

    const { validatePhone } = await import('../../lib/phone')
    const result = validatePhone(phoneCountry, phone)
    if (result.valid) {
      setErrors((current) => {
        if (!current.phone) return current
        const next = { ...current }
        delete next.phone
        return next
      })
      return
    }
    if (result.reason) setErrors((current) => ({ ...current, phone: result.reason }))
  }

  return (
    <form ref={formRef} className="contact-form relative" onSubmit={onSubmit} noValidate>
      <div className="honeypot" aria-hidden="true">
        <input
          id={botId}
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          style={{ display: 'none' }}
        />
      </div>

      <div className="grid min-w-0 gap-4">
        <div>
          <label htmlFor={nameId} className="mb-1.5 block text-[length:var(--text-sm)] text-fg">
            {copy.name}
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            disabled={submitting}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className="field-input"
          />
          {errors.name ? (
            <p
              id={`${nameId}-error`}
              className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-[var(--danger)]"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId} className="mb-1.5 block text-[length:var(--text-sm)] text-fg">
            {copy.email}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            disabled={submitting}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
            className="field-input"
          />
          {errors.email ? (
            <p
              id={`${emailId}-error`}
              className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-[var(--danger)]"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <Suspense fallback={<PhoneFieldFallback />}>
            <PhoneField
              id={phoneId}
              country={phoneCountry}
              value={phone}
              disabled={submitting}
              invalid={Boolean(errors.phone)}
              describedBy={errors.phone ? `${phoneId}-error` : undefined}
              onCountryChange={(iso) => {
                countryTouchedRef.current = true
                setPhoneCountry(iso)
              }}
              onValueChange={setPhone}
              onBlur={() => {
                void validatePhoneField()
              }}
            />
          </Suspense>
          {errors.phone ? (
            <p
              id={`${phoneId}-error`}
              className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-[var(--danger)]"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={messageId} className="mb-1.5 block text-[length:var(--text-sm)] text-fg">
            {copy.message}
          </label>
          <textarea
            id={messageId}
            name="message"
            rows={5}
            maxLength={2000}
            disabled={submitting}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className="field-input min-h-32 resize-y"
          />
          {errors.message ? (
            <p
              id={`${messageId}-error`}
              className="mt-1.5 mb-0 text-[length:var(--text-sm)] text-[var(--danger)]"
            >
              {errors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-accent-fg disabled:opacity-70"
        >
          {submitting ? <span className="spinner" aria-hidden="true" /> : null}
          {submitting ? copy.submitting : copy.submit}
        </button>
      </div>

      <div className="mt-4" aria-live="polite">
        {status === 'success' ? (
          <p className="m-0 text-[length:var(--text-sm)] text-fg" role="status">
            {copy.success}
          </p>
        ) : null}
        {status === 'error' || status === 'missing-key' ? (
          <p className="m-0 text-[length:var(--text-sm)] text-[var(--danger)]" role="alert">
            {status === 'missing-key' ? copy.missingKey : copy.error}
            {mailto ? (
              <>
                {' '}
                <MailtoLink />
              </>
            ) : null}
          </p>
        ) : null}
        {status === 'rate-limited' ? (
          <p className="m-0 text-[length:var(--text-sm)] text-[var(--danger)]" role="status">
            {copy.rateLimited}
          </p>
        ) : null}
      </div>
    </form>
  )
}
