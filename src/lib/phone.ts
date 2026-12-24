import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from 'libphonenumber-js'
import examples from 'libphonenumber-js/examples.mobile.json'
import { contactCopy } from '../data/copy'

export type PhoneCountry = CountryCode

export type CountryOption = {
  iso: PhoneCountry
  name: string
  callingCode: string
}

export type PhoneValidation = {
  valid: boolean
  e164?: string
  international?: string
  reason?: string
}

const PRIMARY_COUNTRY_BY_CALLING_CODE: Record<string, PhoneCountry> = {
  '1': 'US',
  '7': 'RU',
  '44': 'GB',
  '61': 'AU',
  '212': 'MA',
  '262': 'RE',
  '590': 'GP',
  '599': 'CW',
}

let countryListCache: CountryOption[] | undefined

function asCountry(value: string): PhoneCountry | undefined {
  return isSupportedCountry(value) ? value : undefined
}

function countryName(iso: string): string {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(iso) ?? iso
  } catch {
    return iso
  }
}

function preferredCountry(
  parsedCountry: PhoneCountry | undefined,
  callingCode: string,
  selected?: string,
): PhoneCountry | undefined {
  const selectedCountry = selected ? asCountry(selected) : undefined
  if (selectedCountry && getCountryCallingCode(selectedCountry) === callingCode) {
    return selectedCountry
  }

  const primary = PRIMARY_COUNTRY_BY_CALLING_CODE[callingCode]
  if (primary && isSupportedCountry(primary)) {
    return primary
  }

  return parsedCountry
}

export function getCountryList(): CountryOption[] {
  if (countryListCache) return countryListCache

  const list: CountryOption[] = []
  for (const iso of getCountries()) {
    try {
      const callingCode = getCountryCallingCode(iso)
      list.push({ iso, name: countryName(iso), callingCode })
    } catch {
      /* skip codes without metadata */
    }
  }

  list.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  countryListCache = list
  return list
}

export function detectDefaultCountry(): PhoneCountry {
  const language = typeof navigator === 'undefined' ? '' : navigator.language
  let region: string | undefined

  try {
    region = new Intl.Locale(language).region
  } catch {
    region = language.split('-')[1]
  }

  const iso = region?.toUpperCase()
  if (iso && isSupportedCountry(iso)) return iso
  return 'IN'
}

export function getCountryMeta(country: string): CountryOption | undefined {
  const iso = asCountry(country)
  if (!iso) return undefined
  return getCountryList().find((entry) => entry.iso === iso)
}

export function formatAsYouType(country: string, input: string): string {
  const iso = asCountry(country)
  if (!iso) return input
  return new AsYouType(iso).input(input)
}

export function getExamplePlaceholder(country: string): string {
  const iso = asCountry(country)
  if (!iso) return ''
  const example = getExampleNumber(iso, examples)
  return example?.formatNational() ?? ''
}

export function parseInternationalInput(
  input: string,
  selectedCountry?: string,
): { country: PhoneCountry; national: string } | undefined {
  const trimmed = input.trim()
  if (!trimmed.startsWith('+')) return undefined

  const parsed = parsePhoneNumberFromString(trimmed)
  if (!parsed?.countryCallingCode) return undefined

  const country = preferredCountry(parsed.country, parsed.countryCallingCode, selectedCountry)
  if (!country) return undefined

  const national = parsed.nationalNumber
    ? formatAsYouType(country, parsed.formatNational() || parsed.nationalNumber)
    : trimmed.replace(/^\+\d+\s*/, '')

  return { country, national }
}

export function validatePhone(country: string, national: string): PhoneValidation {
  const iso = asCountry(country)
  const meta = iso ? getCountryMeta(iso) : undefined
  const reason = contactCopy.form.errors.phone(
    meta?.name ?? country,
    meta?.callingCode ?? '',
  )

  if (!iso || !meta) {
    return { valid: false, reason }
  }

  const parsed = parsePhoneNumberFromString(national, iso)
  if (!parsed?.isValid() || parsed.countryCallingCode !== meta.callingCode) {
    return { valid: false, reason }
  }

  return {
    valid: true,
    e164: parsed.number,
    international: parsed.formatInternational(),
  }
}

export function countDigits(value: string): number {
  return value.replace(/\D/g, '').length
}

export function sanitizePhoneInput(value: string): string {
  const stripped = value.replace(/[^\d+\s().-]/g, '')
  const plus = stripped.startsWith('+') ? '+' : ''
  const rest = (plus ? stripped.slice(1) : stripped).replace(/\+/g, '')
  const digits = rest.replace(/\D/g, '').slice(0, 15)
  let digitIndex = 0
  let formatted = plus

  for (const char of rest) {
    if (/\d/.test(char)) {
      if (digitIndex >= digits.length) break
      formatted += digits[digitIndex]
      digitIndex += 1
    } else if (digitIndex > 0 || plus) {
      formatted += char
    }
  }

  return formatted
}

export function caretFromDigitIndex(value: string, digitIndex: number): number {
  if (digitIndex <= 0) return value.startsWith('+') ? 1 : 0
  let seen = 0
  for (let index = 0; index < value.length; index += 1) {
    if (/\d/.test(value[index] ?? '')) {
      seen += 1
      if (seen >= digitIndex) return index + 1
    }
  }
  return value.length
}

export function digitIndexFromCaret(value: string, caret: number): number {
  return value.slice(0, Math.max(0, caret)).replace(/\D/g, '').length
}
