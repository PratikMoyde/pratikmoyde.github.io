import { profile } from '../data/profile'
import type { ContactFormValues } from './validation'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const MISSING_KEY_MESSAGE =
  'The contact form is not configured yet. Email the site owner directly.'
const GENERIC_ERROR = 'Something went wrong. Please try again.'

export type ContactSubmitValues = ContactFormValues & {
  botcheck: boolean
  phoneE164?: string
  phoneInternational?: string
}

export type ContactSubmitResult = {
  ok: boolean
  message?: string
}

export function web3formsAccessKey(): string | undefined {
  const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  return key ? key : undefined
}

function kolkataStamp(now: Date): { submitted_date: string; submitted_time: string } {
  const submitted_date = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now)

  const clock = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
    .format(now)
    .replace(/\u202f/g, ' ')

  return { submitted_date, submitted_time: `${clock} IST` }
}

function appendIfPresent(lines: string[], label: string, value: string | undefined) {
  const trimmed = value?.trim()
  if (trimmed) lines.push(`${label}: ${trimmed}`)
}

function formatInquiryMessage(
  values: ContactSubmitValues,
  submitted_date: string,
  submitted_time: string,
): string {
  const lines = [
    'New Website Inquiry',
    'You have received a new inquiry through your website.',
    '',
    'CONTACT INFORMATION',
  ]

  appendIfPresent(lines, 'Name', values.name)
  appendIfPresent(lines, 'Email', values.email)
  if (values.phoneInternational && values.phoneCountry) {
    appendIfPresent(
      lines,
      'Phone',
      `${values.phoneInternational} (${values.phoneCountry})`,
    )
  }

  lines.push('', 'INQUIRY DETAILS')
  appendIfPresent(lines, 'Message', values.message)

  lines.push('', 'SUBMISSION INFORMATION')
  appendIfPresent(lines, 'Date', submitted_date)
  appendIfPresent(lines, 'Time', submitted_time)

  return lines.join('\n')
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== 'object' || value === null) return undefined
  return value as Record<string, unknown>
}

export async function submitContactForm(
  values: ContactSubmitValues,
): Promise<ContactSubmitResult> {
  const accessKey = web3formsAccessKey()
  if (!accessKey) {
    return { ok: false, message: MISSING_KEY_MESSAGE }
  }

  const { submitted_date, submitted_time } = kolkataStamp(new Date())
  const body = new FormData()
  body.append('access_key', accessKey)
  body.append('from_name', `${profile.name} Portfolio`)
  body.append('subject', `New Contact Form Submission - ${profile.name} Portfolio`)
  body.append('name', values.name)
  body.append('email', values.email)
  body.append('replyto', values.email)
  if (values.phoneE164 && values.phoneCountry) {
    body.append('phone', values.phoneE164)
    body.append('phone_country', values.phoneCountry)
  }
  body.append('botcheck', values.botcheck ? 'true' : '')
  body.append('message', formatInquiryMessage(values, submitted_date, submitted_time))
  body.append('submitted_date', submitted_date)
  body.append('submitted_time', submitted_time)

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    })

    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      return { ok: false, message: GENERIC_ERROR }
    }

    const json = asRecord(payload)
    const success = response.ok && json?.success === true
    if (success) return { ok: true }

    const apiMessage = typeof json?.message === 'string' ? json.message.trim() : ''
    return { ok: false, message: apiMessage || GENERIC_ERROR }
  } catch {
    return { ok: false, message: GENERIC_ERROR }
  }
}
