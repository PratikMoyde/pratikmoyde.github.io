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
  architecture?: string[]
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
    slug: 'realtime-chat',
    title: 'Real-Time Chat Application',
    theme: 'chat',
    tier: 'featured',
    status: '',
    role: 'Senior React Native developer',
    overview:
      'A dedicated messaging app for ongoing conversations. People can send text, photos, and voice notes, and start audio calls without leaving the thread. The product is built so a chat stays current, media stays available, and a dropped connection does not erase what someone just sent.',
    architecture: [
      'The screen layer shows the conversation, composer, media, and call state. It stays focused on what the user sees and taps.',
      'A live connection keeps messages and call signals moving as they happen, so nobody has to refresh the chat.',
      'A local cache stores recent threads and media, so reopening a conversation is fast and does not download the same files again.',
      'If the network drops, unsent messages wait and retry. The user can keep reading earlier messages while the app recovers.',
    ],
    features: [
      {
        group: 'Messaging',
        items: [
          'One-to-one chat with live delivery, so new messages appear without a manual refresh',
          'Conversation history that remains readable even when the connection is weak',
          'Clear send, delivered, and failed states so people know whether a message went through',
        ],
      },
      {
        group: 'Media',
        items: [
          'Photo and voice-note sharing inside the thread',
          'Upload progress and retry, so a large file does not silently fail',
          'On-device caching of recent media for quicker reopen and lower repeat downloads',
        ],
      },
      {
        group: 'Audio calling',
        items: [
          'Start an audio call from the conversation',
          'Incoming call handling with a dedicated call state',
          'Return to the same thread after the call ends',
        ],
      },
    ],
    engineering: [
      'Socket-based live channel for messages and call signaling',
      'Local persistence for recent conversations and cached media',
      'Memory-conscious media handling so long threads stay usable on mid-range phones',
      'Retry and request-lock patterns for send, upload, and reconnect',
    ],
    services: ['Socket.IO', 'REST API', 'Push notifications'],
    deployment: ['Android and iOS builds', 'Release signing and store-ready packages'],
    stack: ['React Native', 'TypeScript', 'Socket.IO', 'REST APIs', 'Local cache'],
  },
  {
    slug: 'single-vendor-shop',
    title: 'Single-Vendor Shopping App',
    theme: 'commerce',
    tier: 'featured',
    status: '',
    role: 'Senior React Native developer',
    overview:
      'A complete shopping app for one store. Customers browse the catalog, open product details, manage a cart, and complete checkout. The same app also covers order follow-up, so buying does not stop at the payment screen.',
    architecture: [
      'Catalog, product, cart, and order screens share one product model, so price, stock, and images stay consistent.',
      'Cart state lives in the app and is checked again at checkout, which reduces surprises if an item changes.',
      'Checkout talks to payment and order APIs through a service layer, keeping store screens separate from payment details.',
      'Order history is stored against the customer account, so people can return later and see what they bought.',
    ],
    features: [
      {
        group: 'Browse',
        items: [
          'Product catalog with categories, search, and product detail pages',
          'Clear pricing, availability, and image galleries',
        ],
      },
      {
        group: 'Cart and checkout',
        items: [
          'Add, update, and remove items before paying',
          'Checkout flow with address, order summary, and payment handoff',
        ],
      },
      {
        group: 'Orders',
        items: [
          'Order confirmation and order history',
          'Status updates so customers can follow fulfillment',
        ],
      },
    ],
    engineering: [
      'Shared catalog and cart state across browse, product, and checkout screens',
      'Validated API responses for price, stock, and order payloads',
      'Loading, empty, and error states for catalog and checkout',
    ],
    services: ['REST APIs', 'Payment gateway'],
    deployment: ['Android and iOS builds'],
    stack: ['React Native', 'TypeScript', 'REST APIs', 'State management'],
  },
  {
    slug: 'device-monitor',
    title: 'Connected Device Monitor',
    theme: 'iot',
    tier: 'featured',
    status: '',
    role: 'React Native developer',
    overview:
      'A simple companion app for a connected device. A user can find the device, connect to it, and see live readings on the phone. The goal is a clear device status, not a complex control panel.',
    architecture: [
      'The app scans for a nearby device, then keeps one active connection instead of juggling several sessions.',
      'Live readings are shown on a single status screen, so the user can tell immediately whether the device is connected and updating.',
      'Basic configuration stays in the same flow: connect, confirm the device, then adjust a small set of settings.',
    ],
    features: [
      {
        group: 'Connection',
        items: ['Scan for a nearby device', 'Connect and show connection status', 'Reconnect after a drop'],
      },
      {
        group: 'Monitoring',
        items: ['Live readings on the phone', 'Simple device details and last-updated state'],
      },
    ],
    engineering: [
      'Bluetooth Low Energy scan, connect, and reconnect handling',
      'UI updates driven by device events rather than manual refresh',
    ],
    services: ['Bluetooth Low Energy'],
    deployment: ['Android and iOS builds'],
    stack: ['React Native', 'BLE', 'Native Android & iOS integrations'],
  },
  {
    slug: 'community-platform',
    title: 'Community & Social Platform',
    theme: 'community',
    tier: 'featured',
    status: 'shipped',
    role: 'Senior React Native developer',
    overview:
      'A cross-platform community app with a social feed, groups, friends, real-time chat, and notifications. People can post, talk, and stay updated without leaving the mobile experience.',
    architecture: [
      'Feature areas such as feed, groups, chat, and profile are separated, so one flow can change without rewriting the whole app.',
      'A shared API layer handles login tokens, errors, and retries, which keeps screens from each inventing their own network logic.',
      'Live chat uses a persistent connection, while the feed and profile use standard request-and-response APIs.',
      'Media is uploaded through a dedicated path and then shown in posts, chat, and group files.',
    ],
    features: [
      {
        group: 'Auth',
        items: [
          'Email or username login, token refresh, OTP password reset, and remembered sessions',
        ],
      },
      {
        group: 'Feed',
        items: [
          'Paginated posts with photos and video, likes, bookmarks, comments, mentions, edit, delete, and report',
        ],
      },
      {
        group: 'Groups and friends',
        items: [
          'Public and private groups, join and leave, group feed, shared files, members, and events',
          'Friend requests with live relationship state',
        ],
      },
      {
        group: 'Chat and notifications',
        items: [
          'Real-time one-to-one messaging with text, images, GIFs, and voice notes',
          'Push and in-app notifications with unread badges and deep links',
        ],
      },
    ],
    engineering: [
      'Centralized token refresh, request logging, and error mapping',
      'Local persistence for session and frequently used data',
      'Reusable loading, empty, and error states',
      'Scroll and gesture motion without per-frame React state updates',
    ],
    services: [
      'Object storage with presigned uploads',
      'Firebase Cloud Messaging',
      'Notifee',
      'Firebase Crashlytics',
      'Socket.IO',
      'REST API',
    ],
    deployment: [
      'TestFlight and Google Play internal testing',
      'Signed Android and iOS builds',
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
    status: '',
    role: 'Senior React Native developer',
    overview:
      'A personal-safety app paired with a Bluetooth wearable. The product is built around fast SOS activation, live location, and safety tools that should keep working when the phone is not in the foreground.',
    architecture: [
      'The wearable and phone stay paired over Bluetooth, so an SOS action on the device can reach the app quickly.',
      'Safety actions are treated as high-priority flows: alert, location, and confirmation stay short and hard to miss.',
      'Background services keep location and safety monitoring available when the app is closed.',
    ],
    features: [
      {
        group: 'Safety',
        items: [
          'SOS alert activation from the wearable',
          'Live location tracking',
          'Safety timer',
          'Bluetooth pairing with the wearable',
        ],
      },
    ],
    engineering: [
      'Background services for safety features when the app is closed',
      'Native Android and iOS Bluetooth integration',
      'Location updates designed for ongoing safety use, not a one-time map pin',
    ],
    services: ['Bluetooth Low Energy', 'Geolocation', 'Background services'],
    deployment: ['Android and iOS builds'],
    stack: ['React Native', 'BLE', 'Native Android/iOS', 'Geolocation', 'Background Services'],
  },
  {
    slug: 'iot-companion',
    title: 'IoT Device Companion App',
    theme: 'iot',
    tier: 'featured',
    status: '',
    role: 'Senior React Native developer',
    overview:
      'A cross-platform app that talks to Bluetooth hardware through native modules. Users can scan, connect, monitor live data, and configure the device from the phone.',
    architecture: [
      'React Native owns the screens and product flow. Native Android and iOS modules own the Bluetooth conversation with the hardware.',
      'Device events move through a narrow bridge, so the UI can update quickly without blocking the rest of the app.',
      'Live monitoring and configuration share the same connection lifecycle: scan, connect, stream, then disconnect cleanly.',
    ],
    features: [
      {
        group: 'Device',
        items: [
          'Device scan and connect',
          'Live monitoring',
          'Device configuration',
          'Live data streaming',
        ],
      },
    ],
    engineering: [
      'Custom Kotlin and Swift native BLE modules',
      'Low-latency UI updates for live device data',
      'Connection recovery when the device or phone drops the link',
    ],
    services: ['Bluetooth Low Energy', 'Socket.IO'],
    deployment: ['Android and iOS builds'],
    stack: ['React Native', 'Kotlin', 'Swift', 'BLE', 'Native Modules', 'Socket.IO'],
  },
  {
    slug: 'merchant-sales',
    title: 'Merchant Sales Operations App',
    theme: 'merchant',
    tier: 'featured',
    status: '',
    overview:
      'A merchant-facing app for catalog browsing, merchant onboarding, and day-to-day sales inquiries.',
    architecture: [
      'Catalog, onboarding, and inquiry flows share one merchant data model.',
      'Form and API validation happen before submission, so incomplete merchant records are caught early.',
    ],
    features: [
      {
        group: 'Sales',
        items: ['Catalog browsing', 'Merchant onboarding', 'Sales inquiry workflow'],
      },
    ],
    engineering: ['Centralized state for merchant and catalog data', 'Validated API layer'],
    services: ['REST APIs'],
    deployment: ['iOS and Android build preparation and store distribution'],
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
    status: '',
    overview:
      'A mobile community platform where members connect, communicate, and share business opportunities.',
    architecture: [
      'Feed, connections, and messaging are separate product areas that share the same member identity.',
      'Live conversation uses a realtime channel, while profile and connection updates use standard APIs.',
    ],
    features: [
      {
        group: 'Community',
        items: ['Social feed', 'Connections', 'Messaging', 'Community interaction'],
      },
    ],
    engineering: [
      'Shared member state across feed, connections, and messaging',
      'Realtime updates for conversation without a full screen reload',
    ],
    services: ['REST APIs', 'Real-time communication'],
    deployment: ['Android and iOS builds'],
    stack: ['React Native', 'REST APIs', 'real-time communication'],
  },
  {
    slug: 'scoring-app',
    title: 'Scoring Application',
    theme: 'scoring',
    tier: 'more',
    status: '',
    overview: 'A mobile scoring application for recording and reviewing scored activity.',
    architecture: [
      'Scoring screens write to a shared result model, then sync through the API.',
    ],
    stack: ['React Native', 'JavaScript', 'REST APIs'],
  },
  {
    slug: 'booking-app',
    title: 'Booking Application',
    theme: 'booking',
    tier: 'more',
    status: '',
    overview: 'A mobile booking application for browsing availability and managing bookings.',
    architecture: [
      'Availability, booking, and confirmation stay in one flow so a selected slot cannot drift from the final booking.',
    ],
    stack: ['React Native', 'JavaScript', 'REST APIs'],
  },
  {
    slug: 'wellness-commerce',
    title: 'Health & Wellness E-commerce App',
    theme: 'commerce',
    tier: 'more',
    status: 'in-progress',
    overview:
      'An e-commerce app with an ERP-backed catalog and orders, online payments, shipping integration, and scheduled reminder notifications.',
    architecture: [
      'Catalog and orders stay aligned with the ERP source, while the mobile app owns browse, cart, and checkout.',
      'Payment and shipping are handled as service integrations, not as screen-level logic.',
    ],
    features: [
      {
        group: 'Commerce',
        items: [
          'Catalog and product browsing',
          'Order placement and payment',
          'Shipping updates',
          'Scheduled reminder notifications',
        ],
      },
    ],
    engineering: [
      'ERP-backed catalog and order flow',
      'Payment and shipping integrations',
      'Local notifications for scheduled reminders',
    ],
    services: ['Payment gateway', 'Shipping integration', 'Local notifications'],
    stack: [
      'React Native',
      'payment gateway',
      'shipping integration',
      'local notifications',
    ],
  },
  {
    slug: 'barcode-registration',
    title: 'Barcode Registration & Scanning App',
    theme: 'scan',
    tier: 'more',
    status: 'in-progress',
    overview:
      'Admin-only registration, barcode generation with a validity period, and scan-to-log of entries.',
    architecture: [
      'Admins create a registration record, generate a time-limited barcode, and later scan that code to log an entry.',
    ],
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
    architecture: sanitizeOptionalList(project.architecture),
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
