import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { ProjectTheme } from '../../lib/schema'

type ProjectArtSize = 'card' | 'compact' | 'header'

type ProjectArtProps = {
  theme: ProjectTheme
  size?: ProjectArtSize
  className?: string
}

function SafetyArt() {
  return (
    <>
      <circle className="project-art-pulse" cx="80" cy="50" r="22" />
      <circle className="project-art-pulse project-art-pulse-delay" cx="80" cy="50" r="22" />
      <path
        d="M80 22c10 6 18 7 24 7v16c0 14-9 24-24 31-15-7-24-17-24-31V29c6 0 14-1 24-7Z"
        fill="color-mix(in srgb, currentColor 16%, transparent)"
      />
      <path d="M80 22c10 6 18 7 24 7v16c0 14-9 24-24 31-15-7-24-17-24-31V29c6 0 14-1 24-7Z" />
      <path d="M118 58c0 8-8 16-8 16s-8-8-8-16a8 8 0 1 1 16 0Z" fill="color-mix(in srgb, currentColor 22%, transparent)" />
      <path d="M118 58c0 8-8 16-8 16s-8-8-8-16a8 8 0 1 1 16 0Z" />
      <circle cx="110" cy="58" r="2.4" fill="currentColor" stroke="none" />
    </>
  )
}

function ChatArt() {
  return (
    <>
      <g className="project-art-float">
        <rect x="26" y="24" width="58" height="36" rx="12" fill="color-mix(in srgb, currentColor 14%, transparent)" />
        <rect x="26" y="24" width="58" height="36" rx="12" />
        <path d="M40 60v10l13-10" />
        <path d="M38 38h34M38 46h22" />
      </g>
      <g className="project-art-float project-art-float-delay">
        <rect x="76" y="42" width="52" height="32" rx="11" fill="color-mix(in srgb, currentColor 18%, transparent)" />
        <rect x="76" y="42" width="52" height="32" rx="11" />
        <path d="M114 74v9l-12-9" />
        <path d="M86 54h28M86 62h18" />
      </g>
      <circle className="project-art-pulse" cx="118" cy="28" r="10" fill="color-mix(in srgb, currentColor 20%, transparent)" />
      <path d="M114 28h8M118 24v8" />
    </>
  )
}

function CommunityArt() {
  return (
    <>
      <g className="project-art-float">
        <rect x="28" y="28" width="52" height="34" rx="12" fill="color-mix(in srgb, currentColor 14%, transparent)" />
        <rect x="28" y="28" width="52" height="34" rx="12" />
        <path d="M42 62v10l12-10" />
      </g>
      <g className="project-art-float project-art-float-delay">
        <rect x="68" y="40" width="48" height="30" rx="11" fill="color-mix(in srgb, currentColor 18%, transparent)" />
        <rect x="68" y="40" width="48" height="30" rx="11" />
        <path d="M104 70v9l-11-9" />
      </g>
      <circle cx="46" cy="78" r="4" fill="currentColor" stroke="none" />
      <circle cx="80" cy="86" r="4" fill="currentColor" stroke="none" />
      <circle cx="114" cy="76" r="4" fill="currentColor" stroke="none" />
      <path d="M50 78h26M84 86h26M50 80l26 6M84 84l26-6" />
    </>
  )
}

function IotArt() {
  return (
    <>
      <rect x="58" y="32" width="44" height="36" rx="4" fill="color-mix(in srgb, currentColor 16%, transparent)" />
      <rect x="58" y="32" width="44" height="36" rx="4" />
      <rect x="68" y="42" width="24" height="16" rx="2" />
      <path d="M64 32v-8M72 32v-8M80 32v-8M88 32v-8M96 32v-8M64 68v8M72 68v8M80 68v8M88 68v8M96 68v8M58 40h-8M58 50h-8M58 60h-8M102 40h8M102 50h8M102 60h8" />
      <path className="project-art-wave" d="M40 38c-8 8-8 16 0 24" />
      <path className="project-art-wave project-art-wave-delay" d="M30 30c-14 12-14 28 0 40" />
      <path className="project-art-wave" d="M120 38c8 8 8 16 0 24" />
      <path className="project-art-wave project-art-wave-delay" d="M130 30c14 12 14 28 0 40" />
    </>
  )
}

function MerchantArt() {
  return (
    <>
      <g className="project-art-float">
        <rect x="28" y="30" width="40" height="48" rx="4" fill="color-mix(in srgb, currentColor 12%, transparent)" />
        <rect x="28" y="30" width="40" height="48" rx="4" />
        <rect x="34" y="36" width="28" height="16" rx="2" />
        <path d="M34 60h20M34 66h14" />
      </g>
      <g className="project-art-float project-art-float-delay">
        <rect x="52" y="24" width="40" height="48" rx="4" fill="color-mix(in srgb, currentColor 18%, transparent)" />
        <rect x="52" y="24" width="40" height="48" rx="4" />
        <rect x="58" y="30" width="28" height="16" rx="2" />
        <path d="M58 54h20M58 60h14" />
      </g>
      <path d="M104 78V46M116 78V36M128 78V52" />
      <path d="M100 78h32" />
      <rect className="project-art-pulse" x="102" y="46" width="6" height="32" fill="color-mix(in srgb, currentColor 28%, transparent)" stroke="none" />
      <rect x="114" y="36" width="6" height="42" fill="color-mix(in srgb, currentColor 40%, transparent)" stroke="none" />
      <rect x="126" y="52" width="6" height="26" fill="color-mix(in srgb, currentColor 28%, transparent)" stroke="none" />
    </>
  )
}

function NetworkArt() {
  return (
    <>
      <path d="M40 50h28M72 50h16M96 50h24M48 50l24-22M80 28l24 22M48 50l24 24M80 74l24-24" />
      <circle className="project-art-pulse" cx="40" cy="50" r="7" fill="color-mix(in srgb, currentColor 22%, transparent)" />
      <circle cx="80" cy="28" r="7" fill="color-mix(in srgb, currentColor 22%, transparent)" />
      <circle className="project-art-pulse project-art-pulse-delay" cx="80" cy="50" r="8" fill="currentColor" stroke="none" />
      <circle cx="80" cy="74" r="7" fill="color-mix(in srgb, currentColor 22%, transparent)" />
      <circle className="project-art-pulse" cx="120" cy="50" r="7" fill="color-mix(in srgb, currentColor 22%, transparent)" />
    </>
  )
}

function ScoringArt() {
  return (
    <>
      <rect x="34" y="24" width="92" height="54" rx="6" fill="color-mix(in srgb, currentColor 12%, transparent)" />
      <rect x="34" y="24" width="92" height="54" rx="6" />
      <rect x="44" y="34" width="30" height="22" rx="3" />
      <rect x="86" y="34" width="30" height="22" rx="3" />
      <path d="M52 45h14M94 45h14" />
      <circle className="project-art-pulse" cx="80" cy="66" r="4" fill="currentColor" stroke="none" />
      <path d="M58 78v8M102 78v8M50 86h60" />
    </>
  )
}

function BookingArt() {
  return (
    <>
      <rect x="42" y="26" width="76" height="56" rx="6" fill="color-mix(in srgb, currentColor 12%, transparent)" />
      <rect x="42" y="26" width="76" height="56" rx="6" />
      <path d="M42 40h76M58 26v-8M102 26v-8" />
      <path d="M54 50h10M74 50h10M94 50h10M54 62h10M74 62h10M94 62h10M54 74h10M74 74h10" />
      <g className="project-art-float">
        <circle cx="112" cy="72" r="12" fill="color-mix(in srgb, currentColor 20%, var(--surface))" />
        <circle cx="112" cy="72" r="12" />
        <path d="M106 72.5 110 77l9-11" />
      </g>
    </>
  )
}

function CommerceArt() {
  return (
    <>
      <g className="project-art-float">
        <path
          d="M46 40h36l-4 36H50L46 40Z"
          fill="color-mix(in srgb, currentColor 16%, transparent)"
        />
        <path d="M46 40h36l-4 36H50L46 40Z" />
        <path d="M54 40c0-8 6-14 10-14s10 6 10 14" />
      </g>
      <g className="project-art-float project-art-float-delay">
        <rect x="90" y="42" width="34" height="16" rx="8" transform="rotate(-28 107 50)" fill="color-mix(in srgb, currentColor 20%, transparent)" />
        <rect x="90" y="42" width="34" height="16" rx="8" transform="rotate(-28 107 50)" />
        <path d="M100 40.5 114 59" />
      </g>
    </>
  )
}

function PlaceholderArt() {
  return (
    <>
      <rect x="34" y="24" width="92" height="52" rx="10" fill="color-mix(in srgb, currentColor 10%, transparent)" />
      <rect x="34" y="24" width="92" height="52" rx="10" />
      <path d="M50 44h60M50 56h40" />
    </>
  )
}

function ScanArt() {
  return (
    <>
      <rect x="36" y="28" width="88" height="48" rx="4" fill="color-mix(in srgb, currentColor 10%, transparent)" />
      <rect x="36" y="28" width="88" height="48" rx="4" />
      <path d="M46 36v32M52 36v32M56 36v32M64 36v32M68 36v32M76 36v32M82 36v32M88 36v32M96 36v32M102 36v32M110 36v32" />
      <path className="project-art-sweep" d="M40 52h80" />
    </>
  )
}

const artByTheme: Record<ProjectTheme, () => ReactNode> = {
  safety: SafetyArt,
  community: CommunityArt,
  chat: ChatArt,
  iot: IotArt,
  merchant: MerchantArt,
  network: NetworkArt,
  scoring: ScoringArt,
  booking: BookingArt,
  commerce: CommerceArt,
  scan: ScanArt,
  placeholder: PlaceholderArt,
}

export function ProjectArt({ theme, size = 'card', className = '' }: ProjectArtProps) {
  const reduced = usePrefersReducedMotion()
  const Art = artByTheme[theme]

  return (
    <div
      className={`project-art project-art-${size}${reduced ? ' is-reduced' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 100" role="presentation" focusable="false">
        <Art />
      </svg>
    </div>
  )
}
