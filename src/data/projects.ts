import { cleanText, filledList, isFilled } from '../lib/content'
import {
  projectSchema,
  type Project,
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
}

const rawProjects: RawProject[] = [
  {
    slug: 'community-platform',
    title: 'Community & Social Platform',
    theme: 'community',
    tier: 'featured',
    status: 'shipped to TestFlight + Play internal testing [CONFIRM production]',
    role: 'Senior React Native developer [CONFIRM]',
    overview:
      'Cross-platform iOS/Android community app: social feed, groups, friends, real-time chat and push notifications, backed by a REST API.',
    features: [
      {
        group: 'Auth',
        items: [
          'email/username login, JWT access + rotating refresh tokens, OTP password reset, remember-me sessions',
        ],
      },
      {
        group: 'Feed',
        items: [
          'paginated posts, multi-media posts with in-app video trim and image crop, moderation-ready approval flow, likes, bookmarks, nested comments, mentions, report, edit, delete',
        ],
      },
      {
        group: 'Profiles',
        items: [
          'scroll-linked collapsing header with sticky tabs, per-field privacy visibility, avatar/cover upload',
        ],
      },
      {
        group: 'Friends',
        items: ['send/cancel/accept/reject requests, remove friend, live relationship state'],
      },
      {
        group: 'Groups',
        items: [
          'public/private groups, join/leave, group feed, forum, shared files with per-file download progress, members, events, media',
        ],
      },
      {
        group: 'Chat',
        items: [
          'real-time 1:1 messaging with text, images, GIFs, voice notes; on-device media caching [CONFIRM shipped]',
        ],
      },
      {
        group: 'Notifications',
        items: [
          'push + in-app list, unread badge, swipe actions, deep linking by notification type',
        ],
      },
      {
        group: 'Settings',
        items: [
          'change password/username (debounced availability check), notification preferences, EN/FR localisation [CONFIRM], light/dark theme [CONFIRM]',
        ],
      },
    ],
    engineering: [
      'Redux Toolkit + RTK Query with centralized token refresh, request logging and error mapping',
      'redux-persist + MMKV; react-hook-form + Zod; strict service-layer separation',
      'Reusable loading/empty/error system (shimmer skeletons); debounce and request-lock for repeatable actions',
      'Reanimated + worklets for scroll-linked and gesture animations without per-frame React state updates',
      'Memory-safe media handling; diagnosed Android crashes on high-bitrate camera video [CONFIRM outcome]',
    ],
    services: [
      'Object storage with presigned uploads',
      'Firebase Cloud Messaging',
      'Notifee',
      'Firebase Crashlytics',
      'Socket.IO',
      'REST API',
      'Google Play In-App Updates [CONFIRM]',
    ],
    deployment: [
      'TestFlight and Google Play internal testing',
      'Signed AAB/IPA builds',
      'Debug vs release separation',
      'In-app update prompts [CONFIRM]',
    ],
    stack: [
      'React Native',
      'TypeScript',
      'React Navigation',
      'Redux Toolkit',
      'RTK Query',
      'MMKV',
      'Reanimated',
      'Socket.IO',
      'Firebase',
    ],
  },
  {
    slug: 'safety-platform',
    title: 'Personal Safety & SOS Platform',
    theme: 'safety',
    tier: 'featured',
    status: '[TODO]',
    overview:
      'Personal-safety app paired with a custom Bluetooth wearable for SOS alerts and live safety features.',
    features: [
      {
        group: 'Product',
        items: [
          'SOS / emergency alert activation from the wearable',
          'live location tracking',
          'geofencing',
          'safety timer',
          'BLE pairing',
        ],
      },
    ],
    engineering: [
      'Background services keep safety features working when the app is closed',
      'Native Android/iOS BLE integration',
    ],
    services: ['[TODO]'],
    deployment: ['[TODO]'],
    stack: ['React Native', 'BLE', 'Native Android/iOS', 'Geolocation', 'Background Services'],
  },
  {
    slug: 'iot-companion',
    title: 'IoT Device Companion App',
    theme: 'iot',
    tier: 'featured',
    status: '[TODO]',
    overview:
      'Cross-platform app that communicates with BLE hardware through custom native modules for device monitoring and configuration.',
    features: [
      {
        group: 'Product',
        items: [
          'device scan/connect',
          'live monitoring',
          'device configuration',
          'live data streaming',
        ],
      },
    ],
    engineering: [
      'Custom Kotlin + Swift native BLE modules',
      'Sub-200ms UI update latency over Socket.IO',
    ],
    services: ['[TODO]'],
    deployment: ['[TODO]'],
    stack: ['React Native', 'Kotlin', 'Swift', 'BLE', 'Native Modules', 'Socket.IO'],
  },
  {
    slug: 'merchant-sales',
    title: 'Merchant Sales Operations App',
    theme: 'merchant',
    tier: 'featured',
    status: '[TODO]',
    overview:
      'Merchant-facing app for catalog browsing, merchant onboarding and day-to-day sales inquiries.',
    features: [
      {
        group: 'Product',
        items: ['catalog browsing', 'merchant onboarding', 'sales inquiry workflow'],
      },
    ],
    engineering: ['Centralized Redux Toolkit state', 'Zod-validated API layer'],
    services: ['[TODO]'],
    deployment: ['iOS/Android build preparation and store distribution'],
    stack: [
      'React Native CLI',
      'TypeScript',
      'Redux Toolkit',
      'React Navigation',
      'Axios',
      'Zod',
    ],
  },
  {
    slug: 'professional-network',
    title: 'Professional Community Network App',
    theme: 'network',
    tier: 'featured',
    status: '[TODO]',
    overview:
      'Mobile community platform where members connect, communicate and share business opportunities.',
    features: [
      {
        group: 'Product',
        items: ['social feed', 'connections', 'messaging', 'community interaction'],
      },
    ],
    engineering: ['[TODO]'],
    services: ['[TODO]'],
    deployment: ['[TODO]'],
    stack: ['React Native', 'REST APIs', 'real-time communication'],
  },
  {
    slug: 'scoring-app',
    title: 'Scoring Application',
    theme: 'scoring',
    tier: 'more',
    status: '[TODO]',
    overview:
      'Mobile scoring application delivered at a previous employer [CONFIRM what is scored]',
    stack: ['React Native', 'JavaScript', 'REST APIs'],
  },
  {
    slug: 'booking-app',
    title: 'Booking Application',
    theme: 'booking',
    tier: 'more',
    status: '[TODO]',
    overview: 'Mobile booking application: browse availability and manage bookings [CONFIRM]',
    stack: ['React Native', 'JavaScript', 'REST APIs'],
  },
  {
    slug: 'wellness-commerce',
    title: 'Health & Wellness E-commerce App',
    theme: 'commerce',
    tier: 'more',
    status: 'in-progress',
    overview:
      'E-commerce app with ERP-backed catalog and orders, online payments, shipping integration and scheduled reminder notifications.',
    stack: ['React Native', 'payment gateway', 'shipping integration', 'local notifications'],
  },
  {
    slug: 'barcode-registration',
    title: 'Barcode Registration & Scanning App',
    theme: 'scan',
    tier: 'more',
    status: 'in-progress [CONFIRM]',
    overview:
      'Admin-only registration, barcode generation with a validity period, and scan-to-log of entries into a spreadsheet.',
    stack: ['React Native', 'barcode generation/scanning'],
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
  }
}

export const projects: Project[] = projectSchema
  .array()
  .parse(rawProjects.map(sanitizeProject))
  .filter((project) => isFilled(project.slug) && isFilled(project.title))

export const featuredProjects: Project[] = projects.filter((project) => project.tier === 'featured')

export const moreProjects: Project[] = projects.filter((project) => project.tier === 'more')

export function getFeaturedProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined
  return featuredProjects.find((project) => project.slug === slug)
}
