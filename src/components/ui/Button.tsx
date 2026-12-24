import type { MouseEvent, ReactNode } from 'react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'tertiary'
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  external?: boolean
}

export function Button({
  href,
  children,
  variant = 'primary',
  onClick,
  external = false,
}: ButtonProps) {
  const styles =
    variant === 'primary'
      ? 'btn btn-primary bg-accent text-accent-fg'
      : variant === 'tertiary'
        ? 'btn btn-tertiary bg-transparent text-accent'
        : 'btn btn-secondary border border-border bg-transparent text-fg'

  return (
    <a
      href={href}
      onClick={onClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`${styles} inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium no-underline`}
    >
      {children}
    </a>
  )
}
