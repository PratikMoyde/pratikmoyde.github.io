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
  photoPath: string
  photoAlt: string
  stats: Stat[]
  proof: string[]
  ndaNote: string
  openTo: string
  availability: string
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

const stats: Stat[] = [{ value: '5+', label: 'Years experience' }]

export const profile: Profile = {
  name: 'Pratik Moyde',
  title: 'Senior React Native Developer',
  tagline: 'I build production Android and iOS apps with React Native.',
  subline:
    'Scalable mobile products with hardware integrations, real-time communication, and clear application architecture.',
  location: 'Indore, Madhya Pradesh, India',
  summary:
    'Senior React Native developer with 5+ years designing and shipping production Android and iOS applications. I work across product architecture, hardware integrations, real-time communication, and release delivery for client and product teams. My focus is maintainable mobile systems: clear navigation and state, reliable native capabilities, and experiences that hold up in real-world use.',
  photoPath: '/pratik-moyde.jpg',
  photoAlt: 'Portrait of Pratik Moyde',
  stats: stats.filter((stat) => isFilled(stat.value) && isFilled(stat.label)),
  proof: filledList([]),
  ndaNote:
    'Client work is under NDA. Project names and screenshots are withheld; detailed walkthroughs are available on request.',
  openTo: 'Open to full-time and freelance',
  availability: 'Actively working · Open for opportunities',
  email: 'pratikmoydedev@gmail.com',
  phone: '+91 7400551925',
  whatsapp: 'https://wa.me/917400551925',
  whatsappMessage: 'Hi Pratik, I found your portfolio and wanted to talk about...',
  linkedin: 'https://www.linkedin.com/in/pratik-moyde-194439210',
  github: 'https://github.com/PratikMoyde',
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

export function profilePhoto(): { src: string; alt: string } | undefined {
  const src = profileText(profile.photoPath)
  const alt = profileText(profile.photoAlt)
  if (!src || !alt) return undefined
  return { src, alt }
}
