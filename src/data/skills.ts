import { filledList, isFilled } from '../lib/content'

export type SkillGroup = {
  group: string
  items: string[]
}

const rawSkills: SkillGroup[] = [
  {
    group: 'Mobile',
    items: [
      'React Native CLI',
      'JavaScript ES6+',
      'TypeScript',
      'React Navigation',
      'React.js (working)',
    ],
  },
  {
    group: 'Architecture',
    items: [
      'New Architecture',
      'Hermes',
      'JSI',
      'TurboModules',
      'Reanimated',
      'Worklets',
      'FlashList',
      'Profiling',
    ],
  },
  {
    group: 'State',
    items: ['Redux', 'Redux Toolkit', 'Context API'],
  },
  {
    group: 'API / Backend',
    items: [
      'REST',
      'GraphQL',
      'Apollo Client',
      'Axios',
      'Zod',
      'Firebase Auth / Firestore / FCM',
      'Socket.IO',
      'WebSockets',
    ],
  },
  {
    group: 'Storage / Offline',
    items: ['SQLite', 'MMKV', 'Realm', 'Offline-first'],
  },
  {
    group: 'Native / Device',
    items: [
      'Kotlin',
      'Java',
      'Swift',
      'Native Modules',
      'BLE',
      'Background services',
      'Geolocation',
    ],
  },
  {
    group: 'Quality',
    items: ['Jest', 'RN Testing Library', 'TDD', 'ESLint', 'Prettier', 'Sentry', 'Flipper'],
  },
  {
    group: 'Release',
    items: [
      'Play Console',
      'App Store Connect',
      'TestFlight',
      'APK / AAB',
      'Signing',
      'OTA updates',
      'Git / GitHub / GitLab',
      'Android Studio',
      'Xcode',
    ],
  },
]

export const skills: SkillGroup[] = rawSkills
  .map((group) => ({
    group: group.group,
    items: filledList(group.items),
  }))
  .filter((group) => isFilled(group.group) && group.items.length > 0)
