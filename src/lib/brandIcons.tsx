import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { FaAws } from 'react-icons/fa6'
import {
  SiAndroid,
  SiApple,
  SiAxios,
  SiBluetooth,
  SiExpress,
  SiFirebase,
  SiGoogleplay,
  SiKotlin,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiSwift,
  SiTypescript,
  SiZod,
} from 'react-icons/si'
import { skillIcon } from './skillIcons'

const matchers: { pattern: RegExp; icon: IconType }[] = [
  { pattern: /firebase|crashlytics|\bfcm\b/i, icon: SiFirebase },
  { pattern: /socket\.?io/i, icon: SiSocketdotio },
  { pattern: /google play/i, icon: SiGoogleplay },
  { pattern: /\baws\b|\bs3\b/i, icon: FaAws },
  { pattern: /\bnode(\.js)?\b/i, icon: SiNodedotjs },
  { pattern: /\bexpress\b/i, icon: SiExpress },
  { pattern: /react native|\breact\b/i, icon: SiReact },
  { pattern: /typescript/i, icon: SiTypescript },
  { pattern: /redux/i, icon: SiRedux },
  { pattern: /\baxios\b/i, icon: SiAxios },
  { pattern: /\bzod\b/i, icon: SiZod },
  { pattern: /\bkotlin\b/i, icon: SiKotlin },
  { pattern: /\bswift\b/i, icon: SiSwift },
  { pattern: /\bble\b|bluetooth/i, icon: SiBluetooth },
  { pattern: /\bandroid\b/i, icon: SiAndroid },
  { pattern: /\bios\b|\bapple\b|\bipa\b/i, icon: SiApple },
]

export function brandIcon(name: string): ReactNode {
  const exact = skillIcon(name)
  if (exact) return exact

  const match = matchers.find((item) => item.pattern.test(name))
  if (!match) return null
  const Icon = match.icon
  return <Icon size={14} />
}
