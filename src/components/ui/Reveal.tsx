import { m } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { getRevealMotion } from '../../lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion()
  const motion = getRevealMotion(reduced)

  return (
    <m.div
      className={className}
      initial={motion.initial}
      animate={'animate' in motion ? motion.animate : undefined}
      whileInView={'whileInView' in motion ? motion.whileInView : undefined}
      viewport={'viewport' in motion ? motion.viewport : undefined}
      transition={{ ...motion.transition, delay: reduced ? 0 : delay }}
    >
      {children}
    </m.div>
  )
}
