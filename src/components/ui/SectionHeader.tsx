import { m } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DURATION_BASE_S, EASE_OUT } from '../../lib/motion'

type SectionHeaderProps = {
  eyebrow: string
  title: string
  headingId: string
  className?: string
  titleClassName?: string
}

export function SectionHeader({
  eyebrow,
  title,
  headingId,
  className = 'max-w-2xl',
  titleClassName = 'font-medium',
}: SectionHeaderProps) {
  const reduced = useReducedMotion()

  return (
    <header className={`mb-10 ${className}`}>
      <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.16em] text-muted">
        {eyebrow}
      </p>
      <m.span
        className="mt-3 block h-0.5 w-12 origin-left bg-accent"
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: reduced ? 0 : DURATION_BASE_S, ease: EASE_OUT }}
      />
      <h2
        id={headingId}
        className={`mt-4 text-[length:var(--text-2xl)] tracking-tight text-fg ${titleClassName}`}
      >
        {title}
      </h2>
    </header>
  )
}
