import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin, FaMedium, FaWhatsapp } from 'react-icons/fa6'
import { HiOutlineEnvelope } from 'react-icons/hi2'
import { socialCopy } from '../../data/copy'
import {
  profile,
  profileLink,
  profileMailto,
  profileWhatsAppHref,
} from '../../data/profile'

type SocialItem = {
  key: string
  href: string
  label: string
  icon: IconType
  external: boolean
}

function socialItems(): SocialItem[] {
  const items: SocialItem[] = []
  const mailto = profileMailto()
  const whatsapp = profileWhatsAppHref()
  const linkedin = profileLink(profile.linkedin)
  const github = profileLink(profile.github)
  const medium = profileLink(profile.medium)

  if (mailto) {
    items.push({
      key: 'email',
      href: mailto,
      label: socialCopy.email,
      icon: HiOutlineEnvelope,
      external: false,
    })
  }

  if (whatsapp) {
    items.push({
      key: 'whatsapp',
      href: whatsapp,
      label: socialCopy.whatsapp,
      icon: FaWhatsapp,
      external: true,
    })
  }

  if (linkedin) {
    items.push({
      key: 'linkedin',
      href: linkedin,
      label: socialCopy.linkedin,
      icon: FaLinkedin,
      external: true,
    })
  }

  if (github) {
    items.push({
      key: 'github',
      href: github,
      label: socialCopy.github,
      icon: FaGithub,
      external: true,
    })
  }

  if (medium) {
    items.push({
      key: 'medium',
      href: medium,
      label: socialCopy.medium,
      icon: FaMedium,
      external: true,
    })
  }

  return items
}

type SocialLinksProps = {
  className?: string
}

export function SocialLinks({ className = '' }: SocialLinksProps) {
  const items = socialItems()
  if (items.length === 0) return null

  return (
    <ul
      className={`m-0 flex list-none flex-wrap items-center gap-2 p-0 ${className}`}
      aria-label={socialCopy.listLabel}
    >
      {items.map((item) => {
        const Icon = item.icon
        return (
          <li key={item.key}>
            <a
              href={item.href}
              aria-label={item.label}
              className="pressable inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-fg no-underline"
              {...(item.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
