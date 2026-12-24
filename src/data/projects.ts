import { cleanText, filledList, isFilled } from '../lib/content'
import {
  projectSchema,
  type Project,
  type ProjectLink,
  type ProjectStatus,
  type ProjectTheme,
  type ProjectTier,
} from '../lib/schema'

type RawFeatureGroup = {
  group: string
  items: string[]
}

type RawProject = {
  slug: string
  title: string
  theme: ProjectTheme
  tier: ProjectTier
  status: string
  role?: string
  overview: string
  features?: RawFeatureGroup[]
  engineering?: string[]
  services?: string[]
  deployment?: string[]
  stack: string[]
  links?: ProjectLink[]
  placeholder?: boolean
}

const rawProjects: RawProject[] = [
  {
    slug: 'upopolis',
    title: 'Upopolis – Mobile Community Platform',
    theme: 'community',
    tier: 'featured',
    status: 'shipped',
    overview:
      'Mobile community platform for a moderated youth network. Members share updates, join groups, make friends, and chat in a private community app.',
    features: [
      {
        group: 'Community',
        items: [
          'Home feed with posts, likes, and comments',
          'Public groups with discussions, events, and shared files',
          'Friend requests and private chat with text, images, GIFs, and voice messages',
          'Notifications for messages, friend requests, and group activity',
        ],
      },
      {
        group: 'Safety and account',
        items: [
          'Administrator review before posts appear',
          'Reporting for posts and groups',
          'Profile visibility controls and account settings',
        ],
      },
    ],
    stack: ['React Native', 'TypeScript', 'React Navigation', 'Socket.IO', 'Firebase'],
    links: [
      { label: 'Website', href: 'https://www.upopolis.com/' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/upopolis/id6814128542' },
    ],
  },
  {
    slug: 'centarc-global',
    title: 'Centarc Global – Personal Safety Application',
    theme: 'safety',
    tier: 'featured',
    status: 'shipped',
    overview:
      'Personal safety application for emergency assistance. Users can alert trusted contacts, share live location and audio, and trigger emergency workflows from the app or connected hardware.',
    features: [
      {
        group: 'Emergency response',
        items: [
          'Real-time emergency alerts with notifications',
          'Live location tracking and sharing with emergency contacts',
          'Audio during emergency situations',
          'Offline SMS alerts for low or no internet connectivity',
          'Silent and loud alert modes',
        ],
      },
      {
        group: 'Safety tools',
        items: [
          'Safety timers and geofencing-based alerts',
          'Consent-based emergency contact management',
          'Alert history and tracking',
          'Multilingual interface',
        ],
      },
    ],
    stack: [
      'React Native',
      'Bluetooth Low Energy (BLE)',
      'Native Android & iOS integrations',
      'REST APIs',
    ],
    links: [
      { label: 'Website', href: 'https://www.centarcglobal.com/' },
      { label: 'App Store', href: 'https://apps.apple.com/app/centarcglobal/id6667116162' },
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.sosbleapp.sosbleapp',
      },
    ],
  },
  {
    slug: 'vbc',
    title: 'Veteran Business Community (VBC)',
    theme: 'network',
    tier: 'featured',
    status: 'shipped',
    overview:
      'Business networking platform for Australian veterans. Members can showcase businesses, share updates, and connect around collaboration, events, and career development.',
    features: [
      {
        group: 'Community',
        items: [
          'Business promotion through user-created posts and profiles',
          'Story sharing for community updates',
          'Job opportunity creation and management',
          'Event creation and participation',
          'Community networking for veterans and professionals',
        ],
      },
    ],
    stack: ['React Native', 'REST APIs', 'Firebase'],
    links: [{ label: 'Website', href: 'https://veteranbc.com/' }],
  },
  {
    slug: 'outfitter',
    title: 'Outfitter – Adventure Activity Booking Platform',
    theme: 'booking',
    tier: 'more',
    status: 'shipped',
    overview:
      'Booking platform for adventure activity providers. Users can explore, filter, and book outdoor experiences across white-label brands.',
    features: [
      {
        group: 'Booking',
        items: [
          'End-to-end booking for adventure and outdoor activities',
          'Payment gateway integrations including Stripe and Authorize.Net',
          'Activity filtering across multiple criteria',
          'White-label support with theme-based UI customization',
        ],
      },
    ],
    stack: ['React Native', 'REST APIs'],
    links: [
      {
        label: 'Outfitter Service',
        href: 'https://apps.apple.com/us/app/outfitter-service/id6474230644',
      },
      { label: 'HUNT365', href: 'https://apps.apple.com/us/app/hunt365/id6475015468' },
    ],
  },
  {
    slug: 'man-on',
    title: 'Man-On – Baseball Scoring Application',
    theme: 'scoring',
    tier: 'more',
    status: '',
    overview:
      'US-based scoring application for baseball games. Built with React Native and JavaScript, with storage and UI libraries for scoring workflows.',
    features: [
      {
        group: 'Product',
        items: [
          'Scoring flows that follow baseball rules',
          'UI for in-game scoring',
          'API integration for data retrieval',
        ],
      },
    ],
    stack: ['React Native', 'JavaScript (ES6+)', 'REST APIs'],
  },
]

function resolveStatus(value: string): ProjectStatus | undefined {
  const cleaned = cleanText(value).toLowerCase()
  if (!isFilled(cleaned)) return undefined
  if (cleaned === 'shipped' || cleaned.startsWith('shipped')) return 'shipped'
  if (cleaned === 'in-progress' || cleaned.startsWith('in-progress')) return 'in-progress'
  return undefined
}

function sanitizeFeatures(features: RawFeatureGroup[] | undefined) {
  if (!features) return undefined
  const cleaned = features
    .map((feature) => ({
      group: cleanText(feature.group),
      items: filledList(feature.items),
    }))
    .filter((feature) => isFilled(feature.group) && feature.items.length > 0)
  return cleaned.length > 0 ? cleaned : undefined
}

function sanitizeOptionalList(values: string[] | undefined) {
  const cleaned = filledList(values)
  return cleaned.length > 0 ? cleaned : undefined
}

function sanitizeLinks(links: ProjectLink[] | undefined) {
  if (!links) return undefined
  const cleaned = links
    .map((link) => ({
      label: cleanText(link.label),
      href: cleanText(link.href),
    }))
    .filter((link) => isFilled(link.label) && isFilled(link.href))
  return cleaned.length > 0 ? cleaned : undefined
}

function sanitizeProject(project: RawProject): Project {
  const role = cleanText(project.role)
  return {
    slug: cleanText(project.slug),
    title: cleanText(project.title),
    theme: project.theme,
    tier: project.tier,
    status: resolveStatus(project.status),
    role: isFilled(role) ? role : undefined,
    overview: cleanText(project.overview),
    features: sanitizeFeatures(project.features),
    engineering: sanitizeOptionalList(project.engineering),
    services: sanitizeOptionalList(project.services),
    deployment: sanitizeOptionalList(project.deployment),
    stack: filledList(project.stack),
    links: sanitizeLinks(project.links),
    placeholder: Boolean(project.placeholder),
  }
}

export const projects: Project[] = projectSchema
  .array()
  .parse(rawProjects.map(sanitizeProject))
  .filter((project) => isFilled(project.slug) && isFilled(project.title))

export const featuredProjects: Project[] = projects.filter((project) => project.tier === 'featured')

export const moreProjects: Project[] = projects.filter((project) => project.tier === 'more')

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined
  return projects.find((project) => project.slug === slug && !project.placeholder)
}

export function getFeaturedProjectBySlug(slug: string | undefined): Project | undefined {
  return getProjectBySlug(slug)
}
