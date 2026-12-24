import { aboutFocus } from '../../data/about'
import { sectionCopy } from '../../data/copy'
import { profile, profileText } from '../../data/profile'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function About() {
  const summary = profileText(profile.summary)
  const copy = sectionCopy.about

  return (
    <Section id="about" labelledBy={copy.headingId} reveal={false}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} headingId={copy.headingId} />

      {summary ? (
        <Reveal>
          <p className="m-0 max-w-3xl text-[length:var(--text-base)] text-muted">{summary}</p>
        </Reveal>
      ) : null}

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
    </Section>
  )
}
