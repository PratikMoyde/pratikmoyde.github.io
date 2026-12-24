import { isFilled } from '../lib/content'

export type AboutFocus = {
  title: string
  body: string
}

const rawFocus: AboutFocus[] = [
  {
    title: 'Scalable mobile applications',
    body: '5+ years building scalable mobile applications and shipping production experiences for Android and iOS.',
  },
  {
    title: 'Hardware and real-time systems',
    body: 'Hardware integrations, including Bluetooth Low Energy, and real-time communication for connected mobile products.',
  },
  {
    title: 'Application architecture',
    body: 'Mobile app architecture that keeps navigation, state, native integrations, and release workflows maintainable as products grow.',
  },
]

export const aboutFocus: AboutFocus[] = rawFocus
  .map((item) => ({
    title: item.title.trim(),
    body: item.body.trim(),
  }))
  .filter((item) => isFilled(item.title) && isFilled(item.body))
