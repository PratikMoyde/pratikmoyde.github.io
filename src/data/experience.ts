import { cleanText, filledList, isFilled } from '../lib/content'

export type ExperienceItem = {
  role: string
  org: string
  period: string
  points: string[]
  current?: boolean
}

const rawExperience: ExperienceItem[] = [
  {
    role: 'Freelance Senior RN Developer',
    org: 'Independent',
    period: 'Feb 2026 – Present',
    current: true,
    points: [
      '3–4 client apps; requirements to release; reusable components, navigation, state',
      'Native Android/iOS capabilities incl. BLE and background functionality',
      'Offline-first with SQLite, MMKV, Realm',
      'Owned builds, signing, TestFlight, store submissions, production releases',
    ],
  },
  {
    role: 'React Native Developer',
    org: 'OneClick IT Consultancy Pvt. Ltd., Indore',
    period: 'Aug 2023 – Feb 2026',
    points: [
      'Cross-platform apps with RN CLI; Stack/Tab/Drawer navigation',
      'REST + GraphQL (Axios, Apollo, Zod); Redux Toolkit + Context',
      'Native Kotlin/Java/Swift incl. BLE peripheral communication',
      'Real-time via Socket.IO/WebSockets',
      'Memory, re-render and list-performance optimization via profiling',
      'Jest + RNTL tests, 80%+ coverage',
      'Secure token storage, certificate pinning, code reviews, Agile, releases',
    ],
  },
  {
    role: 'Junior RN Developer',
    org: 'Cubexo',
    period: 'Jul 2021 – Aug 2023',
    points: [
      'RN + JavaScript features; 2+ client projects incl. scoring and booking apps',
      'API integration, navigation, state management; debugging with team',
    ],
  },
]

export const experience: ExperienceItem[] = rawExperience
  .map((item) => ({
    role: cleanText(item.role),
    org: cleanText(item.org),
    period: cleanText(item.period),
    points: filledList(item.points),
    current: Boolean(item.current),
  }))
  .filter((item) => isFilled(item.role) && isFilled(item.period))
