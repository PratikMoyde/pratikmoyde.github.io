export const sectionIds = [
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'expertise',
  'contact',
] as const

export type SectionId = (typeof sectionIds)[number]

export const navItems: { id: SectionId; label: string }[] = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
]

export const uiCopy = {
  skipToContent: 'Skip to content',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  themeToLight: 'Switch to light theme',
  themeToDark: 'Switch to dark theme',
  primaryNav: 'Primary',
  notFoundTitle: 'Page not found',
  notFoundBody: 'That route does not exist.',
  backHome: 'Back to home',
  routeLoading: 'Loading',
  projectMissing: 'Project not found',
  caseStudy: 'Case study',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  hireMe: 'Hire Me',
  brand: 'Mobile Application Engineer',
} as const
