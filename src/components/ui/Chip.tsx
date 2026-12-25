import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type ChipProps = {
  children: ReactNode
  icon?: ReactNode
  className?: string
  decorative?: boolean
  spotlight?: boolean
}

export function Chip({
  children,
  icon,
  className = '',
  decorative = false,
  spotlight = false,
}: ChipProps) {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const enableSpotlight = spotlight && fine && !reduced
  const frame = useRef(0)

  const onMove = (event: MouseEvent<HTMLSpanElement>) => {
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
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[length:var(--text-xs)] text-fg ${enableSpotlight ? 'chip-spotlight' : ''} ${className}`}
      aria-hidden={decorative ? true : undefined}
      onMouseMove={enableSpotlight ? onMove : undefined}
      style={
        enableSpotlight
          ? ({ '--spot-x': '50%', '--spot-y': '50%' } as CSSProperties)
          : undefined
      }
    >
      {icon ? (
        <span className="inline-flex size-3.5 shrink-0 items-center justify-center text-accent" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 break-words">{children}</span>
    </span>
  )
}
