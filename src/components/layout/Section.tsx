import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import { navItems, type SectionId } from '../../data/nav'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { getRevealMotion } from '../../lib/motion'

type SectionProps = {
  id: string
  children?: ReactNode
  className?: string
  labelledBy?: string
  reveal?: boolean
  spacing?: 'default' | 'hero'
}

export function Section({
  id,
  children,
  className = '',
  labelledBy,
  reveal = true,
  spacing = 'default',
}: SectionProps) {
  const reduced = usePrefersReducedMotion()
  const motion = getRevealMotion(reduced)
  const label = navItems.find((item) => item.id === (id as SectionId))?.label
  const padding = spacing === 'hero' ? 'py-6 md:py-12' : 'py-16 md:py-24'
  const shouldReveal = reveal && !reduced

  return (
    <m.section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      className={`relative mx-auto w-full max-w-5xl scroll-mt-[var(--nav-height)] px-[var(--space-page)] ${padding} ${className}`}
      initial={shouldReveal ? motion.initial : false}
      animate={shouldReveal ? undefined : { opacity: 1, y: 0 }}
      whileInView={shouldReveal && 'whileInView' in motion ? motion.whileInView : undefined}
      viewport={shouldReveal && 'viewport' in motion ? motion.viewport : undefined}
      transition={shouldReveal ? motion.transition : { duration: 0 }}
    >
      {children}
    </m.section>
  )
}
