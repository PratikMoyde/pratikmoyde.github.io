import { contactCopy, socialCopy } from '../../data/copy'
import {
  profile,
  profileLink,
  profileMailto,
  profileText,
  profileWhatsAppHref,
} from '../../data/profile'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { ContactForm } from '../ui/ContactForm'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'
import { SocialLinks } from '../ui/SocialLinks'

type DirectOption = {
  key: string
  href: string
  label: string
  detail?: string
  external: boolean
}

function directOptions(): DirectOption[] {
  const options: DirectOption[] = []
  const email = profileText(profile.email)
  const mailto = profileMailto()
  const whatsapp = profileWhatsAppHref()
  const linkedin = profileLink(profile.linkedin)
  const github = profileLink(profile.github)
  const medium = profileLink(profile.medium)

  if (mailto && email) {
    options.push({
      key: 'email',
      href: mailto,
      label: socialCopy.email,
      detail: email,
      external: false,
    })
  }

  if (whatsapp) {
    options.push({
      key: 'whatsapp',
      href: whatsapp,
      label: socialCopy.whatsapp,
      external: true,
    })
  }

  if (linkedin) {
    options.push({
      key: 'linkedin',
      href: linkedin,
      label: socialCopy.linkedin,
      external: true,
    })
  }

  if (github) {
    options.push({
      key: 'github',
      href: github,
      label: socialCopy.github,
      external: true,
    })
  }

  if (medium) {
    options.push({
      key: 'medium',
      href: medium,
      label: socialCopy.medium,
      external: true,
    })
  }

  return options
}

export function Contact() {
  const options = directOptions()

  return (
    <Section id="contact" labelledBy={contactCopy.headingId} reveal={false}>
      <SectionHeader
        eyebrow={contactCopy.eyebrow}
        title={contactCopy.title}
        headingId={contactCopy.headingId}
      />

      <div className="grid gap-8 md:grid-cols-2 md:items-start md:gap-10">
        <Reveal className="min-w-0">
          <p className="m-0 max-w-xl text-[length:var(--text-base)] text-muted">
            {profileText(profile.openTo)
              ? contactCopy.intro(profileText(profile.openTo) ?? '')
              : contactCopy.introFallback}
          </p>

          {options.length > 0 ? (
            <div className="mt-8">
              <h3 className="m-0 text-[length:var(--text-sm)] font-medium text-fg">
                {contactCopy.directLabel}
              </h3>
              <ul className="mt-3 mb-0 flex list-none flex-col gap-1 p-0">
                {options.map((option) => (
                  <li key={option.key}>
                    <a
                      href={option.href}
                      className="inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2 text-fg no-underline"
                      {...(option.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                    >
                      <span className="text-accent">{option.label}</span>
                      {option.detail ? (
                        <span className="break-all text-muted">{option.detail}</span>
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <SocialLinks className="mt-6" />
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <Card className="min-w-0 p-5">
            <h3 className="mt-0 mb-4 text-[length:var(--text-lg)] font-medium">{contactCopy.formTitle}</h3>
            <ContactForm />
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
