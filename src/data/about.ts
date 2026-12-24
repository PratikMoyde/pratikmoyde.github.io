import { isFilled } from '../lib/content'

export type AboutFocus = {
  title: string
  body: string
}

const rawFocus: AboutFocus[] = [
  {
    title: 'Cross-platform delivery',
    body: '5+ years building, optimizing and shipping cross-platform apps for Android and iOS with React Native CLI and TypeScript, including production releases on both stores.',
  },
  {
    title: 'Native & BLE',
    body: 'Native Android and iOS integrations in Kotlin, Java and Swift, including native modules and BLE peripheral communication.',
  },
  {
    title: 'Real-time & offline-first',
    body: 'Real-time communication with Socket.IO and WebSockets, and offline-first storage with SQLite, MMKV and Realm.',
  },
]

export const aboutFocus: AboutFocus[] = rawFocus
  .map((item) => ({
    title: item.title.trim(),
    body: item.body.trim(),
  }))
  .filter((item) => isFilled(item.title) && isFilled(item.body))
