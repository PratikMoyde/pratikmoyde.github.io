import { Link } from 'react-router-dom'
import { uiCopy } from '../data/nav'

export function NotFoundPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-[var(--space-page)] py-16">
      <h1 className="text-[length:var(--text-2xl)]">{uiCopy.notFoundTitle}</h1>
      <p className="mt-3 text-muted">{uiCopy.notFoundBody}</p>
      <Link className="mt-6 inline-flex min-h-11 items-center text-accent" to="/">
        {uiCopy.backHome}
      </Link>
    </section>
  )
}
