import { cleanText, filledList, isFilled, optionalUrl } from '../lib/content'

export type Stat = {
  value: string
  label: string
}

export type Education = {
  degree: string
  period: string
  school: string
}

export type Profile = {
  name: string
  title: string
  tagline: string
  subline: string
  location: string
  summary: string
  stats: Stat[]
  proof: string[]
  ndaNote: string
  openTo: string
  email: string
  phone: string
  whatsapp: string
  whatsappMessage: string
  linkedin: string
  github: string
  medium: string
  resumePath: string
  resumeFileName: string
  education: Education[]
  certifications: string[]
}

const stats: Stat[] = [
  { value: '5+', label: 'Years experience' },
  { value: '9+', label: 'Projects delivered' },
  { value: '5+', label: 'Built end-to-end' },
  { value: 'iOS + Android', label: 'Cross-platform delivery' },
]

export const profile: Profile = {
  name: 'Pratik Moyde',
  title: 'Senior React Native Developer',
  tagline: 'I build production iOS & Android apps — BLE, real-time, offline-first.',
  subline:
    'I build scalable, high-performance mobile and web applications that solve real-world problems.',
  location: 'Indore, Madhya Pradesh, India',
  summary:
    '5+ years building, optimizing and shipping cross-platform apps for Android and iOS. React Native CLI, TypeScript, New Architecture, native Android/iOS integrations, BLE, real-time communication, offline-first. Manages client projects, implementation and production releases on both stores.',
  stats: stats.filter((stat) => isFilled(stat.value) && isFilled(stat.label)),
  proof: filledList([
    '80%+ test coverage',
    'sub-200ms live UI updates over Socket.IO',
    'secure token storage + certificate pinning',
  ]),
  ndaNote:
    'Client work is under NDA. Project names and screenshots are withheld; detailed walkthroughs are available on request.',
  openTo: 'Open to full-time and freelance',
  email: 'pratikmoyde1925@gmail.com',
  phone: '+91 7400551925',
  whatsapp: 'https://wa.me/917400551925',
  whatsappMessage: 'Hi Pratik, I found your portfolio and wanted to talk about...',
  linkedin: 'https://www.linkedin.com/in/pratik-moyde-194439210',
  github: 'https://github.com/pratikmoyde',
  medium: 'https://medium.com/@pratikmoyde1925',
  resumePath: '/Pratik_Moyde_Resume.pdf',
  resumeFileName: 'Pratik_Moyde_Resume.pdf',
  education: [
    {
      degree: 'MCA',
      period: '2019 – 2021',
      school: 'Devi Ahilya Vishwavidyalaya, MP',
    },
    {
      degree: 'BCA',
      period: '2016 – 2019',
      school: 'Devi Ahilya Vishwavidyalaya, MP',
    },
  ],
  certifications: filledList([
    'Meta React Native Developer (Coursera)',
    'JavaScript Algorithms and Data Structures (freeCodeCamp)',
  ]),
}

export function profileLink(value: string): string | undefined {
  return optionalUrl(value)
}

export function profileText(value: string): string | undefined {
  const cleaned = cleanText(value)
  return isFilled(cleaned) ? cleaned : undefined
}

export function profileMailto(): string | undefined {
  const email = profileText(profile.email)
  return email ? `mailto:${email}` : undefined
}

export function profileWhatsAppHref(): string | undefined {
  const href = profileLink(profile.whatsapp)
  if (!href) return undefined

  const message = profileText(profile.whatsappMessage)
  if (!message) return href

  const join = href.includes('?') ? '&' : '?'
  return `${href}${join}text=${encodeURIComponent(message)}`
}

export function profileResume(): { href: string; fileName: string } | undefined {
  const href = profileText(profile.resumePath)
  const fileName = profileText(profile.resumeFileName)
  if (!href || !fileName) return undefined
  return { href, fileName }
}
