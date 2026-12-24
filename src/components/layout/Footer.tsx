import { footerCopy, resumeCopy } from '../../data/copy'
import { profile, profileResume, profileText } from '../../data/profile'
import { withBase } from '../../lib/paths'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getScrollBehavior } from '../../lib/motion'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  const reduced = usePrefersReducedMotion()
  const name = profileText(profile.name)
  const resume = profileResume()
  const year = new Date().getFullYear()

  const backToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: getScrollBehavior(reduced) })
  }

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-[var(--space-page)] py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            {name ? <p className="m-0 font-medium text-fg">{name}</p> : null}
            {name ? (
              <p className="mt-1 mb-0 text-sm text-muted">{footerCopy.copyright(year, name)}</p>
            ) : null}
          </div>
          <SocialLinks />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {resume ? (
            <a
              href={withBase(resume.href)}
              download={resume.fileName}
              className="inline-flex min-h-11 items-center text-sm text-fg no-underline"
            >
              {resumeCopy.download}
            </a>
          ) : null}
          <button
            type="button"
            onClick={backToTop}
            className="inline-flex min-h-11 items-center text-sm text-muted"
          >
            {footerCopy.backToTop}
          </button>
        </div>
      </div>
    </footer>
  )
}
