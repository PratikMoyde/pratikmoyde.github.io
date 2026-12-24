import type { ReactNode } from 'react'
import {
  Bluetooth,
  Gauge,
  Layers,
  RefreshCw,
  Smartphone,
  Workflow,
} from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiAndroidstudio,
  SiFirebase,
  SiGit,
  SiGraphql,
  SiJavascript,
  SiReact,
  SiRecoil,
  SiRedux,
  SiSocketdotio,
  SiTypescript,
  SiXcode,
} from 'react-icons/si'

const brandIcons: Record<string, IconType> = {
  'React Native': SiReact,
  'React Native CLI': SiReact,
  'JavaScript (ES6+)': SiJavascript,
  'JavaScript ES6+': SiJavascript,
  TypeScript: SiTypescript,
  'React.js': SiReact,
  'React.js (working)': SiReact,
  'Redux / Recoil': SiRedux,
  Redux: SiRedux,
  Recoil: SiRecoil,
  'REST APIs / GraphQL': SiGraphql,
  GraphQL: SiGraphql,
  Firebase: SiFirebase,
  'Firebase Auth / Firestore / FCM': SiFirebase,
  'Socket.IO': SiSocketdotio,
  'Git / GitHub / GitLab': SiGit,
  'Android Studio': SiAndroidstudio,
  Xcode: SiXcode,
}

const lucideIcons: Record<string, typeof Bluetooth> = {
  'Bluetooth Low Energy (BLE)': Bluetooth,
  BLE: Bluetooth,
  'Native Android & iOS integrations': Smartphone,
  'Performance Optimization': Gauge,
  'OTA Updates': RefreshCw,
  'Mobile App Architecture': Layers,
  'React Navigation': Workflow,
}

export function skillIcon(name: string): ReactNode {
  const Brand = brandIcons[name]
  if (Brand) return <Brand size={14} />

  const Lucide = lucideIcons[name]
  if (Lucide) return <Lucide size={14} />

  return null
}
