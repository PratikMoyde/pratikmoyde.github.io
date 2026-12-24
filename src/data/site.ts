import { profile, profileLink, profileText } from './profile'
import { getFeaturedProjectBySlug } from './projects'
import { projectDisplayName } from '../lib/projectView'

export const siteCopy = {
  ogImagePath: '/og-image.png',
  ogImageAlt: 'Pratik Moyde, Senior React Native Developer',
} as const

export function siteName(): string {
  return profileText(profile.name) ?? 'Portfolio'
}

export const knowsAbout = ['React Native', 'TypeScript', 'BLE', 'iOS', 'Android'] as const

export function siteTitle(): string {
  const name = siteName()
  const title = profileText(profile.title)
  const location = profileText(profile.location)
  const place = location?.includes('India') ? 'Indore, India' : location
  if (title && place) return `${name} — ${title} | ${place}`
  return title ? `${name} — ${title}` : name
}

export function siteDescription(): string {
  const tagline = profileText(profile.tagline)
  const name = siteName()
  const title = profileText(profile.title)
  const location = profileText(profile.location)
  if (tagline && title && location) {
    return `${name} — ${title} in ${location}. ${tagline}`
  }
  if (tagline && title) return `${name} — ${title}. ${tagline}`
  return tagline ?? `${name} portfolio`
}

export function configuredSiteUrl(): string | undefined {
  const fromEnv = import.meta.env.VITE_SITE_URL?.trim().replace(/\/$/, '')
  return fromEnv ? fromEnv : undefined
}

export function resolvedSiteUrl(): string {
  const configured = configuredSiteUrl()
  if (configured) return configured
  if (typeof window !== 'undefined') return window.location.origin
  return ''
}

export function absoluteUrl(path: string, origin = resolvedSiteUrl()): string {
  if (!origin) return path
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`
}

export function personJsonLd(origin = resolvedSiteUrl()) {
  const sameAs = [profile.linkedin, profile.github, profile.medium]
    .map((value) => profileLink(value))
    .filter((value): value is string => Boolean(value))

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteName(),
    jobTitle: profileText(profile.title),
    knowsAbout: [...knowsAbout],
    description: siteDescription(),
    email: profileText(profile.email),
    url: origin || undefined,
    image: origin ? absoluteUrl(siteCopy.ogImagePath, origin) : siteCopy.ogImagePath,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Indore',
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    sameAs,
  }
}

export function projectSeoTitle(slug: string): string | undefined {
  const project = getFeaturedProjectBySlug(slug)
  if (!project) return undefined
  return `${projectDisplayName(project)} · ${siteName()}`
}
