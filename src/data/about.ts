import { isFilled } from '../lib/content'

export type AboutFocus = {
  title: string
  body: string
}

const rawFocus: AboutFocus[] = [
  {
    title: 'Production mobile products',
    body: '5+ years building scalable React Native applications and shipping Android and iOS experiences for client and product teams.',
  },
  {
    title: 'Hardware and real-time systems',
    body: 'Bluetooth Low Energy, connected-device workflows, and live communication features that need to stay reliable beyond the happy path.',
  },
  {
    title: 'Application architecture',
    body: 'Clear navigation, state, service layers, and native integrations so products remain maintainable as features and environments grow.',
  },
]

export const aboutFocus: AboutFocus[] = rawFocus
  .map((item) => ({
    title: item.title.trim(),
    body: item.body.trim(),
  }))
  .filter((item) => isFilled(item.title) && isFilled(item.body))
