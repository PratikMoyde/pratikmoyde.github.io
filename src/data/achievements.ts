import { isFilled } from '../lib/content'

export type Achievement = {
  title: string
  body: string
}

const rawAchievements: Achievement[] = [
  {
    title: 'Production mobile applications',
    body: 'Shipped production mobile applications for real users on Android and iOS.',
  },
  {
    title: 'BLE hardware integrations',
    body: 'Integrated Bluetooth Low Energy hardware with mobile applications.',
  },
  {
    title: 'Real-time features with Socket.IO',
    body: 'Built real-time product features using Socket.IO.',
  },
  {
    title: 'White-label deployments',
    body: 'Supported multi-environment white-label deployments from a shared mobile codebase.',
  },
  {
    title: 'Android and iOS development',
    body: 'Delivered cross-platform Android and iOS development, including native platform integrations.',
  },
]

export const achievements: Achievement[] = rawAchievements
  .map((item) => ({
    title: item.title.trim(),
    body: item.body.trim(),
  }))
  .filter((item) => isFilled(item.title) && isFilled(item.body))
