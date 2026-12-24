import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navItems, uiCopy, type SectionId } from '../../data/nav'
import { profile, profileText } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getScrollBehavior } from '../../lib/motion'
import { ResumeLink } from '../ui/ResumeLink'
import { ThemeToggle } from '../ui/ThemeToggle'

function sectionHref(id: SectionId, onHome: boolean) {
  return onHome ? `#${id}` : `/#${id}`
}

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'
  const { active, activate } = useActiveSection(onHome)
  const reduced = usePrefersReducedMotion()
  const [open, setOpen] = useState(false)
  const [menuPath, setMenuPath] = useState(pathname)
  const drawerRef = useRef<HTMLDivElement>(null)
  const drawerId = useId()
  const brand = profileText(profile.name) ?? 'Portfolio'

  const close = useCallback(() => setOpen(false), [])

  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpen(false)
  }

  useFocusTrap(open, drawerRef, close)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const nodes = [
      document.querySelector('.skip-link'),
      document.querySelector('header > div'),
      document.getElementById('main'),
      document.querySelector('footer'),
      document.querySelector('.mobile-contact-bar'),
    ]

    for (const node of nodes) {
      node?.setAttribute('inert', '')
    }

    return () => {
      for (const node of nodes) {
        node?.removeAttribute('inert')
      }
    }
  }, [open])

  const goToSection = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault()
    close()

    activate(id)

    if (!onHome) {
      navigate(`/#${id}`)
      return
    }

    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: getScrollBehavior(reduced), block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-[var(--nav-height)] w-full max-w-5xl items-center justify-between gap-3 px-[var(--space-page)]">
          <Link
          to="/"
          className="inline-flex min-h-11 min-w-0 items-center truncate font-medium text-fg no-underline"
          onClick={() => close()}
        >
          {brand}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={uiCopy.primaryNav}>
          {navItems.map((item) => {
            const isActive = onHome && active === item.id
            return (
              <a
                key={item.id}
                href={sectionHref(item.id, onHome)}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => goToSection(event, item.id)}
                className={`relative inline-flex min-h-11 items-center px-3 text-sm no-underline ${
                  isActive ? 'text-fg' : 'text-muted'
                }`}
              >
                {item.label}
                <span
                  className={`nav-underline${isActive ? ' is-active' : ''}`}
                  aria-hidden="true"
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden lg:inline-flex">
            <ResumeLink className="px-3" />
          </span>
          <span className="header-resume lg:hidden">
            <ResumeLink compact className="px-3" />
          </span>
          <ThemeToggle />
          <button
            type="button"
            className="pressable inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-fg lg:hidden"
            aria-expanded={open}
            aria-controls={drawerId}
            aria-label={open ? uiCopy.closeMenu : uiCopy.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-bg/70"
            aria-label={uiCopy.closeMenu}
            onClick={close}
          />
          <div
            ref={drawerRef}
            id={drawerId}
            role="dialog"
            aria-modal="true"
            aria-label={uiCopy.primaryNav}
            className="absolute inset-y-0 right-0 flex w-[min(20rem,100%)] flex-col border-l border-border bg-surface p-4"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="m-0 truncate font-medium">{brand}</p>
              <button
                type="button"
                className="pressable inline-flex size-11 items-center justify-center rounded-xl border border-border text-fg"
                aria-label={uiCopy.closeMenu}
                onClick={close}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col" aria-label={uiCopy.primaryNav}>
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={sectionHref(item.id, onHome)}
                  aria-current={onHome && active === item.id ? 'location' : undefined}
                  onClick={(event) => goToSection(event, item.id)}
                  className="inline-flex min-h-11 items-center text-fg no-underline"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4">
              <ResumeLink className="w-full" />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
