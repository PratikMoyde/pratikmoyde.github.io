import { projectPageCopy } from '../../data/copy'
import type { ProjectLink } from '../../lib/schema'

type ProjectLinksProps = {
  links?: ProjectLink[]
  className?: string
}

export function ProjectLinks({ links, className = '' }: ProjectLinksProps) {
  if (!links || links.length === 0) return null

  return (
    <ul
      className={`m-0 flex list-none flex-wrap gap-2 p-0 ${className}`}
      aria-label={projectPageCopy.links}
    >
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-accent no-underline"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}
