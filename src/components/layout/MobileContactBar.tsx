import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa6'
import { HiOutlineEnvelope } from 'react-icons/hi2'
import { mobileContactCopy } from '../../data/copy'
import { profileMailto, profileWhatsAppHref } from '../../data/profile'

const MOBILE_QUERY = '(max-width: 767px)'
const ROOT_CLASS = 'has-mobile-contact-bar'

export function MobileContactBar() {
  const mailto = profileMailto()
  const whatsapp = profileWhatsAppHref()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY)
    let pastHero = false
    let footerVisible = false
    let contactVisible = false
    let formFocused = false

    const sync = () => {
      const next =
        media.matches && pastHero && !footerVisible && !contactVisible && !formFocused
      setVisible(next)
      document.documentElement.classList.toggle(ROOT_CLASS, next)
    }

    const updatePastHero = () => {
      const hero = document.getElementById('hero')
      if (hero) {
        pastHero = hero.getBoundingClientRect().bottom <= 0
      } else {
        pastHero = window.scrollY > 48
      }
      sync()
    }

    const hero = document.getElementById('hero')
    const heroObserver =
      hero &&
      new IntersectionObserver(
        ([entry]) => {
          pastHero = Boolean(entry && !entry.isIntersecting)
          sync()
        },
        { threshold: 0 },
      )

    if (hero && heroObserver) heroObserver.observe(hero)

    const footer = document.querySelector('footer')
    const footerObserver =
      footer &&
      new IntersectionObserver(
        ([entry]) => {
          footerVisible = Boolean(entry?.isIntersecting)
          sync()
        },
        { threshold: 0.05 },
      )

    if (footer && footerObserver) footerObserver.observe(footer)

    const contact = document.getElementById('contact')
    const contactObserver =
      contact &&
      new IntersectionObserver(
        ([entry]) => {
          contactVisible = Boolean(entry?.isIntersecting)
          sync()
        },
        { threshold: 0.08 },
      )

    if (contact && contactObserver) contactObserver.observe(contact)

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target
      formFocused =
        target instanceof HTMLElement && Boolean(target.closest('.contact-form'))
      sync()
    }

    const onFocusOut = () => {
      window.requestAnimationFrame(() => {
        const active = document.activeElement
        formFocused =
          active instanceof HTMLElement && Boolean(active.closest('.contact-form'))
        sync()
      })
    }

    updatePastHero()
    window.addEventListener('scroll', updatePastHero, { passive: true })
    window.addEventListener('resize', updatePastHero)
    media.addEventListener('change', sync)
    document.addEventListener('focusin', onFocusIn)
    document.addEventListener('focusout', onFocusOut)

    return () => {
      window.removeEventListener('scroll', updatePastHero)
      window.removeEventListener('resize', updatePastHero)
      media.removeEventListener('change', sync)
      document.removeEventListener('focusin', onFocusIn)
      document.removeEventListener('focusout', onFocusOut)
      footerObserver?.disconnect()
      contactObserver?.disconnect()
      heroObserver?.disconnect()
      document.documentElement.classList.remove(ROOT_CLASS)
    }
  }, [])

  if (!mailto && !whatsapp) return null

  return (
    <div
      className={`mobile-contact-bar md:hidden ${visible ? 'is-visible' : ''}`}
      hidden={!visible}
      role="region"
      aria-label={mobileContactCopy.barLabel}
    >
      {whatsapp ? (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-3 text-sm font-medium text-accent-fg no-underline"
        >
          <FaWhatsapp size={18} aria-hidden="true" />
          {mobileContactCopy.whatsapp}
        </a>
      ) : null}
      {mailto ? (
        <a
          href={mailto}
          className="btn btn-secondary inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm font-medium text-fg no-underline"
        >
          <HiOutlineEnvelope size={18} aria-hidden="true" />
          {mobileContactCopy.email}
        </a>
      ) : null}
    </div>
  )
}
