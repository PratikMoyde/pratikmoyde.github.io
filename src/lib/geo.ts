import type { CountryCode } from 'libphonenumber-js'
import { getCountryList } from './phone'

const CACHE_KEY = 'visitor-country'
const FAILURE_MARKER = '!'
const ENDPOINT = 'https://ipwho.is/?fields=success,country_code'
const TIMEOUT_MS = 3000

let inflight: Promise<CountryCode | null> | null = null

function asKnownCountry(value: string): CountryCode | null {
  const iso = value.trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(iso)) return null
  return getCountryList().some((country) => country.iso === iso) ? (iso as CountryCode) : null
}

function readCache(): CountryCode | null | undefined {
  try {
    const stored = sessionStorage.getItem(CACHE_KEY)
    if (stored === null) return undefined
    return asKnownCountry(stored)
  } catch {
    return undefined
  }
}

function writeCache(value: string): void {
  try {
    sessionStorage.setItem(CACHE_KEY, value)
  } catch {
    /* ignore quota / private mode */
  }
}

function readDevOverride(): CountryCode | null | undefined {
  if (import.meta.env.DEV) {
    try {
      const raw = new URLSearchParams(window.location.search).get('geo')
      if (raw === null || raw === '') return undefined
      return asKnownCountry(raw)
    } catch {
      return undefined
    }
  }
  return undefined
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

async function lookupCountry(): Promise<CountryCode | null> {
  const controller = new AbortController()
  const timeoutId = globalThis.setTimeout(() => {
    controller.abort()
  }, TIMEOUT_MS)

  try {
    const response = await fetch(ENDPOINT, { signal: controller.signal })
    if (!response.ok) {
      writeCache(FAILURE_MARKER)
      return null
    }

    let payload: unknown
    try {
      payload = await response.json()
    } catch {
      writeCache(FAILURE_MARKER)
      return null
    }

    if (!isRecord(payload) || payload.success !== true || typeof payload.country_code !== 'string') {
      writeCache(FAILURE_MARKER)
      return null
    }

    const country = asKnownCountry(payload.country_code)
    if (!country) {
      writeCache(FAILURE_MARKER)
      return null
    }

    writeCache(country)
    return country
  } catch {
    writeCache(FAILURE_MARKER)
    return null
  } finally {
    globalThis.clearTimeout(timeoutId)
  }
}

function withCallerSignal(
  promise: Promise<CountryCode | null>,
  signal?: AbortSignal,
): Promise<CountryCode | null> {
  if (!signal) return promise
  if (signal.aborted) return Promise.resolve(null)

  return new Promise((resolve) => {
    const onAbort = () => {
      signal.removeEventListener('abort', onAbort)
      resolve(null)
    }

    signal.addEventListener('abort', onAbort)
    void promise.then((value) => {
      signal.removeEventListener('abort', onAbort)
      resolve(value)
    })
  })
}

export async function getVisitorCountry(signal?: AbortSignal): Promise<CountryCode | null> {
  try {
    const override = readDevOverride()
    if (override !== undefined) return override

    const cached = readCache()
    if (cached !== undefined) return cached

    if (signal?.aborted) return null

    if (!inflight) {
      inflight = lookupCountry().finally(() => {
        inflight = null
      })
    }

    return await withCallerSignal(inflight, signal)
  } catch {
    return null
  }
}
