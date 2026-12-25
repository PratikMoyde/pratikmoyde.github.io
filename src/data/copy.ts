export const sectionCopy = {
  about: {
    eyebrow: 'About',
    title:
      "Hi, I'm Pratik, a Senior React Native Developer who takes mobile apps from idea to app store.",
    titleAccent: 'Senior React Native Developer',
    headingId: 'about-heading',
    p1: "I don't stop at screens. I shape the architecture, wire up the native layer, work with client and product teams, and see the app through to its App Store and Play Store release.",
    highlight: '5+ years, Android and iOS, built for real-world use.',
    p2: 'My edge is where software meets hardware: React Native front ends backed by Kotlin and Swift native modules, Bluetooth (BLE) devices and real-time communication, all on an architecture that stays maintainable as the product grows.',
    focusLabel: 'What I do',
    exploringLabel: 'AI in my workflow',
    proofLabel: 'Proof points',
    photoLabel: 'Profile photo',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technical skills',
    headingId: 'skills-heading',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Experience',
    headingId: 'experience-heading',
    current: 'Current',
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Featured projects',
    headingId: 'projects-heading',
    subline: 'Selected mobile products from client work. Names and screenshots are withheld under NDA.',
    more: 'More work',
    moreId: 'projects-more',
    readCaseStudy: 'View details',
    extraStack: '+{count}',
    features: 'Key features',
    placeholder: 'Placeholder',
    linksLabel: 'Project links',
    status: {
      shipped: 'Shipped',
      'in-progress': 'In progress',
    },
  },
  expertise: {
    eyebrow: 'Expertise',
    title: 'Achievements & expertise',
    headingId: 'expertise-heading',
  },
} as const

export const projectPageCopy = {
  headingId: 'project-heading',
  caseStudy: 'Case study',
  overview: 'Overview',
  overviewId: 'project-overview',
  architecture: 'How it is built',
  architectureId: 'project-architecture',
  functionality: 'Key functionality',
  functionalityId: 'project-functionality',
  engineering: 'Engineering highlights',
  engineeringId: 'project-engineering',
  services: 'Services & integrations',
  servicesId: 'project-services',
  deployment: 'Release & deployment',
  deploymentId: 'project-deployment',
  summaryLabel: 'Project summary',
  role: 'Role',
  status: 'Status',
  stack: 'Stack',
  backToProjects: 'Back to projects',
  previous: 'Previous project',
  next: 'Next project',
  confidentialName: 'Confidential client project',
  pagerLabel: 'More projects',
  ndaTitle: 'Under NDA',
  walkthrough: 'Ask for a walkthrough',
  walkthroughHref: '/#contact',
  links: 'Links',
} as const

export const heroCopy = {
  headingId: 'hero-heading',
  keyword: 'React Native',
  viewProjects: 'View Projects',
  contactMe: 'Contact me',
  statsLabel: 'Highlights',
  proofLabel: 'Proof points',
  marqueeLabel: 'Technologies',
  phoneLabel: 'Mobile architecture overview',
  layers: [
    { title: 'Interface', detail: 'React Native screens and animations' },
    { title: 'Application', detail: 'State, navigation and APIs' },
    { title: 'Data', detail: 'Offline storage and media handling' },
    { title: 'Real-time', detail: 'Sockets and push notifications' },
    { title: 'Device layer', detail: 'BLE, IoT and native modules' },
    { title: 'Delivery', detail: 'App Store, Play Store and OTA updates' },
  ],
} as const

export const resumeCopy = {
  download: 'Download Resume',
  short: 'Resume',
} as const

export const socialCopy = {
  listLabel: 'Social links',
  email: 'Email',
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  medium: 'Medium',
} as const

export const contactCopy = {
  eyebrow: 'Contact',
  title: 'Contact',
  headingId: 'contact-heading',
  intro: (availability: string) => `${availability}. Send a note, or reach out directly.`,
  introFallback: 'Send a note, or reach out directly.',
  directLabel: 'Direct options',
  formTitle: 'Send a message',
  form: {
    name: 'Name',
    email: 'Email',
    phone: 'Phone number',
    phoneHint: 'Optional. Used only to reply to your inquiry.',
    phoneCountry: 'Country calling code',
    phoneSearch: 'Search countries',
    phoneSuggested: 'Suggested',
    phoneEmpty: 'No countries found',
    phoneList: 'Countries',
    message: 'Message',
    submit: 'Send message',
    submitting: 'Sending…',
    success: 'Thanks — your message is on its way. I will reply soon.',
    error: 'Something went wrong. Please try again, or email me directly.',
    rateLimited: 'Please wait 30 seconds before sending another message.',
    missingKey:
      'The contact form is not configured yet. Email me directly and I will get back to you.',
    subject: 'Portfolio contact',
    errors: {
      name: 'Enter a name between 2 and 80 characters.',
      email: 'Enter a valid email address.',
      phone: (country: string, callingCode: string) =>
        callingCode
          ? `Enter a valid phone number for ${country} (+${callingCode})`
          : `Enter a valid phone number for ${country}`,
      message: 'Enter a message between 10 and 2000 characters.',
    },
  },
} as const

export const footerCopy = {
  backToTop: 'Back to top',
  copyright: (year: number, name: string) => `© ${year} ${name}`,
} as const

export const mobileContactCopy = {
  barLabel: 'Quick contact',
  whatsapp: 'WhatsApp',
  email: 'Email',
} as const
