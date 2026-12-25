import { m } from 'framer-motion'
import { aboutFocus } from '../../data/about'
import { sectionCopy } from '../../data/copy'
import { genai, hasGenAIContent } from '../../data/genai'
import { profile, profilePhoto } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DURATION_BASE_S, EASE_OUT } from '../../lib/motion'
import { withBase } from '../../lib/paths'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Reveal } from '../ui/Reveal'

function AboutHeading({ title, accent }: { title: string; accent: string }) {
  const index = title.indexOf(accent)
  if (index === -1) return title

  return (
    <>
      {title.slice(0, index)}
      <span className="about-heading-accent">{accent}</span>
      {title.slice(index + accent.length)}
    </>
  )
}

export function About() {
  const photo = profilePhoto()
  const copy = sectionCopy.about
  const showAi = hasGenAIContent(genai)
  const reduced = useReducedMotion()

  return (
    <Section id="about" labelledBy={copy.headingId} reveal={false} className="about-section">
      <Reveal>
        <div className="about-kicker">
          <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.16em] text-muted">
            {copy.eyebrow}
          </p>
          <m.span
            className="mt-3 block h-0.5 w-12 origin-left bg-accent"
            aria-hidden="true"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: reduced ? 0 : DURATION_BASE_S, ease: EASE_OUT }}
          />
        </div>
      </Reveal>

      <div className="about-layout">
        {photo ? (
          <Reveal className="about-photo-reveal">
            <figure className="about-photo m-0">
              <img
                src={withBase(photo.src)}
                alt={photo.alt}
                width={800}
                height={1000}
                className="about-photo-image"
              />
              <figcaption className="sr-only">{copy.photoLabel}</figcaption>
            </figure>
          </Reveal>
        ) : null}

        <div className="about-text">
          <Reveal>
            <h2 id={copy.headingId} className="about-heading m-0 text-fg">
              <AboutHeading title={copy.title} accent={copy.titleAccent} />
            </h2>
          </Reveal>

          <div className="about-copy">
            <Reveal>
              <p className="about-copy-p m-0 text-[length:var(--text-base)] text-muted">{copy.p1}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="about-copy-highlight m-0 text-[length:var(--text-base)] font-medium text-accent">
                {copy.highlight}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-copy-p m-0 text-[length:var(--text-base)] text-muted">{copy.p2}</p>
            </Reveal>
          </div>
        </div>
      </div>

      {profile.proof.length > 0 ? (
        <Reveal className="mt-8">
          <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
            {copy.proofLabel}
          </p>
          <ul
            className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0"
            aria-label={copy.proofLabel}
          >
            {profile.proof.map((item) => (
              <li key={item} className="min-w-0">
                <Chip>{item}</Chip>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : null}

      {aboutFocus.length > 0 ? (
        <div className="mt-10">
          <h3 className="mb-4 text-[length:var(--text-lg)] font-medium">{copy.focusLabel}</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {aboutFocus.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <Card className="h-full p-5">
                  <h4 className="m-0 text-[length:var(--text-base)] font-medium">{item.title}</h4>
                  <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      ) : null}

      {showAi ? (
        <div className="mt-10">
          <h3 className="mb-4 text-[length:var(--text-lg)] font-medium">{copy.exploringLabel}</h3>
          <Reveal>
            <Card className="p-5">
              <h4 className="m-0 text-[length:var(--text-base)] font-medium">{genai.headline}</h4>
              {genai.note ? (
                <p className="mt-2 mb-0 max-w-3xl text-[length:var(--text-sm)] text-muted">{genai.note}</p>
              ) : null}
              {genai.exploring.length > 0 ? (
                <ul
                  className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0"
                  aria-label={copy.exploringLabel}
                >
                  {genai.exploring.map((item) => (
                    <li key={item} className="min-w-0">
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              ) : null}
            </Card>
          </Reveal>
        </div>
      ) : null}
    </Section>
  )
}
