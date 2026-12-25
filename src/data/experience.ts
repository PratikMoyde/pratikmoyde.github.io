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
    role: 'Freelancer',
    org: 'Independent',
    period: 'March 2026 – Present',
    current: true,
    points: [
      'Worked across 3–4 client mobile apps using React Native, JavaScript, and TypeScript.',
      'Handled requirements, UI implementation, API integration, debugging, and release preparation.',
      'Built reusable components, navigation flows, and state management for cross-platform apps.',
      'Implemented native Android and iOS capabilities, including BLE and background functionality.',
      'Implemented local persistence and offline-first workflows with SQLite, MMKV, and Realm.',
      'Managed Android and iOS builds, signing, TestFlight, store submissions, and production releases.',
    ],
  },
  {
    role: 'Software Engineer Level 2',
    org: 'OneClick IT Consultancy',
    period: 'August 2023 – February 2026',
    points: [
      'Designed, developed, implemented, and integrated hybrid mobile applications.',
      'Built responsive UIs, reusable components, and Socket.IO chat.',
      'Deployed Android and iOS apps and managed multiple white-label environments.',
      'Used Redux and Recoil for state management, plus social authentication.',
    ],
  },
  {
    role: 'React Native Developer',
    org: 'Cubexo',
    period: 'July 2021 – August 2023',
    points: [
      'Designed and developed UI in React Native.',
      'Implemented RESTful APIs with Axios and integrated third-party APIs.',
      'Contributed to UI development, feature implementation, API integration, and bug resolution.',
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
