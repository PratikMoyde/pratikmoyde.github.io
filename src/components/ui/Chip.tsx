import type { ReactNode } from 'react'

type ChipProps = {
  children: ReactNode
  icon?: ReactNode
  className?: string
  decorative?: boolean
}

export function Chip({ children, icon, className = '', decorative = false }: ChipProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border border-border bg-bg px-2.5 py-1 font-mono text-[length:var(--text-xs)] text-fg ${className}`}
      aria-hidden={decorative ? true : undefined}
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
