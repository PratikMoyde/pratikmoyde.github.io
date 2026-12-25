import { Check } from 'lucide-react'
import type { CSSProperties, MouseEvent } from 'react'
import { heroCopy } from '../../data/copy'
import { profile, profileText } from '../../data/profile'
import { skills } from '../../data/skills'
import { useCountUp, parseCountStat } from '../../hooks/useCountUp'
import { useInView } from '../../hooks/useInView'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { scrollToId } from '../../lib/motion'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { ResumeLink } from '../ui/ResumeLink'
import { Reveal } from '../ui/Reveal'
import { SocialLinks } from '../ui/SocialLinks'

function renderNowrapPhrase(text: string, phrase: string) {
  const index = text.indexOf(phrase)
  if (index === -1) return text
  return (
    <>
      {text.slice(0, index)}
      <span className="hero-nowrap">{phrase}</span>
      {text.slice(index + phrase.length)}
    </>
  )
}

function StatValue({ value }: { value: string }) {
  const reduced = useReducedMotion()
  const parsed = parseCountStat(value)
  const { ref, inView } = useInView<HTMLSpanElement>(0.4)
  const counted = useCountUp(parsed?.target ?? 0, inView, reduced)

  if (!parsed) {
    return <span>{value}</span>
  }

  return (
    <span ref={ref}>
      {parsed.prefix}
      {counted}
      {parsed.suffix}
    </span>
  )
}

const ARCH_SPARKS = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  delay: (index % 9) * 0.35,
  drift: 7 + (index % 5),
  twinkle: 1.6 + (index % 4) * 0.35,
}))

function ArchitectureVisual() {
  const reduced = useReducedMotion()

  return (
    <div className={`arch-stage${reduced ? ' is-reduced' : ''}`}>
      <div className="arch-glow" aria-hidden="true" />
      {reduced ? null : (
        <div className="arch-glitter" aria-hidden="true">
          {ARCH_SPARKS.map((spark) => (
            <span
              key={spark.id}
              className="arch-spark"
              style={
                {
                  '--spark-x': `${spark.x}%`,
                  '--spark-y': `${spark.y}%`,
                  '--spark-delay': `${spark.delay}s`,
                  '--spark-drift': `${spark.drift}s`,
                  '--spark-twinkle': `${spark.twinkle}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}
      <div className="arch-signal" aria-hidden="true">
        <span className="arch-signal-line" />
        <span className="arch-signal-track">
          <span className="arch-signal-pulse" />
        </span>
      </div>
      <ol className="arch-cards" aria-label={heroCopy.phoneLabel}>
        {heroCopy.layers.map((layer, index) => (
          <li
            key={layer.title}
            className={`arch-card ${index % 2 === 0 ? 'is-left' : 'is-right'}`}
          >
            <div className="arch-card-float">
              <div className="arch-card-face">
                <span className="arch-card-clip" aria-hidden="true">
                  <span className="arch-card-shimmer" />
                </span>
                <span className="arch-card-glow" aria-hidden="true" />
                <span className="arch-card-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="arch-card-copy">
                  <span className="arch-card-title">{layer.title}</span>
                  <span className="arch-card-detail">{layer.detail}</span>
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function TechMarquee() {
  const items = skills.flatMap((group) => group.items)
  const loop = [...items, ...items]

  return (
    <div className="marquee" role="region" aria-label={heroCopy.marqueeLabel}>
      <div className="marquee-track">
        {loop.map((item, index) => (
          <Chip
            key={`${item}-${index}`}
            className={`marquee-chip shrink-0 whitespace-nowrap ${index >= items.length ? 'marquee-copy' : ''}`}
            decorative={index >= items.length}
            spotlight
          >
            {item}
          </Chip>
        ))}
      </div>
    </div>
  )
}

export function Hero() {
  const reduced = useReducedMotion()
  const name = profileText(profile.name)
  const title = profileText(profile.title)
  const tagline = profileText(profile.tagline)
  const subline = profileText(profile.subline)
  const availability = profileText(profile.availability) ?? profileText(profile.openTo)
  const location = profileText(profile.location)

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    scrollToId(id, reduced)
  }

  return (
    <>
      <section
        id="hero"
        aria-labelledby={heroCopy.headingId}
        className="hero-shell scroll-mt-[var(--nav-height)]"
      >
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-inner relative mx-auto flex min-h-[calc(100dvh-var(--nav-height))] w-full max-w-5xl flex-col justify-center px-[var(--space-page)] py-3 md:py-10">
          <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10">
            <div>
              {availability ? (
                <Reveal>
                  <p className="avail-chip m-0 inline-flex min-h-8 max-w-full items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[length:var(--text-xs)] text-muted">
                    <span className="avail-tick" aria-hidden="true">
                      <Check size={11} strokeWidth={2.6} />
                    </span>
                    <span className="min-w-0">{availability}</span>
                  </p>
                </Reveal>
              ) : null}

              {location ? (
                <Reveal delay={0.04}>
                  <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">{location}</p>
                </Reveal>
              ) : null}

              {name ? (
                <Reveal delay={0.06}>
                  <h1
                    id={heroCopy.headingId}
                    className="hero-name mt-2 text-[length:var(--text-hero)] font-semibold tracking-tighter text-fg md:mt-3"
                  >
                    {name}
                  </h1>
                  <span className="hero-name-rule mt-2 block h-0.5 w-12 bg-accent" aria-hidden="true" />
                </Reveal>
              ) : (
                <h1 id={heroCopy.headingId} className="sr-only">
                  {heroCopy.phoneLabel}
                </h1>
              )}

              {title ? (
                <Reveal delay={0.12}>
                  <p className="role-pill mt-3 mb-0">
                    <span className="avail-dot" aria-hidden="true" />
                    {title}
                  </p>
                </Reveal>
              ) : null}

              {tagline ? (
                <Reveal delay={0.18}>
                  <p className="hero-tagline mt-3 max-w-xl text-[length:var(--text-base)] text-fg">
                    {renderNowrapPhrase(tagline, 'offline-first')}
                  </p>
                </Reveal>
              ) : null}

              {subline ? (
                <Reveal delay={0.2}>
                  <p className="hero-subline mt-2 max-w-xl text-[length:var(--text-sm)] text-muted">
                    {subline}
                  </p>
                </Reveal>
              ) : null}

              <Reveal delay={0.24}>
                <div className="hero-ctas mt-4 flex flex-wrap items-center gap-2 md:mt-5 md:gap-3">
                  <ResumeLink />
                  <Button href="#projects" onClick={(event) => go(event, 'projects')}>
                    {heroCopy.viewProjects}
                  </Button>
                </div>
              </Reveal>

              <div data-hero-slot="social" className="mt-3 flex flex-wrap items-center gap-3">
                <SocialLinks />
              </div>
            </div>

            <Reveal delay={0.16} className="arch-stage-slot min-w-0 w-full">
              <ArchitectureVisual />
            </Reveal>
          </div>

          {profile.stats.length > 0 ? (
            <Reveal delay={0.3}>
              <ul
                className="hero-stats mt-3 grid list-none grid-cols-2 gap-2 p-0 md:mt-6 md:grid-cols-4 md:gap-3"
                aria-label={heroCopy.statsLabel}
              >
                {profile.stats.map((stat) => (
                  <li key={stat.label} className="min-w-0">
                    <p className="m-0 break-words text-[length:var(--text-lg)] font-medium text-fg">
                      <StatValue value={stat.value} />
                    </p>
                    <p className="mt-1 mb-0 break-words text-[length:var(--text-xs)] text-muted">
                      {stat.label}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>
      <TechMarquee />
    </>
  )
}
