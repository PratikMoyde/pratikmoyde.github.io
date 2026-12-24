import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type CardProps = {
  children: ReactNode
  className?: string
  spotlight?: boolean
}

export function Card({ children, className = '', spotlight = false }: CardProps) {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const enableSpotlight = spotlight && fine && !reduced
  const frame = useRef(0)

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (!enableSpotlight) return
    const node = event.currentTarget
    const { clientX, clientY } = event
    if (frame.current) return
    frame.current = window.requestAnimationFrame(() => {
      frame.current = 0
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--spot-x', `${clientX - rect.left}px`)
      node.style.setProperty('--spot-y', `${clientY - rect.top}px`)
    })
  }

  return (
    <article
      className={`card ${enableSpotlight ? 'card-spotlight' : ''} ${className}`}
      onMouseMove={enableSpotlight ? onMove : undefined}
      style={
        enableSpotlight
          ? ({ '--spot-x': '50%', '--spot-y': '50%' } as CSSProperties)
          : undefined
      }
    >
      {children}
    </article>
  )
}
