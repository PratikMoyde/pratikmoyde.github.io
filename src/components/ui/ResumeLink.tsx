import { resumeCopy } from '../../data/copy'
import { profileResume } from '../../data/profile'
import { withBase } from '../../lib/paths'

type ResumeLinkProps = {
  className?: string
  compact?: boolean
}

export function ResumeLink({ className = '', compact = false }: ResumeLinkProps) {
  const resume = profileResume()
  if (!resume) return null

  return (
    <a
      href={withBase(resume.href)}
      download={resume.fileName}
      className={`btn btn-secondary inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-transparent px-4 text-sm font-medium text-fg no-underline ${className}`}
      aria-label={compact ? resumeCopy.download : undefined}
    >
      {compact ? resumeCopy.short : resumeCopy.download}
    </a>
  )
}
