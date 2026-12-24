import { aboutFocus } from '../../data/about'
import { sectionCopy } from '../../data/copy'
import { genai, hasGenAIContent } from '../../data/genai'
import { profile, profileText } from '../../data/profile'
import { skillIcon } from '../../lib/skillIcons'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function About() {
  const summary = profileText(profile.summary)
  const copy = sectionCopy.about
  const showGenAI = hasGenAIContent(genai)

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

      {showGenAI ? (
        <Reveal className="mt-8">
          <Card className="p-5">
            <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
              {copy.exploringLabel}
            </p>
            {genai.headline ? (
              <h3 className="mt-3 mb-0 text-[length:var(--text-lg)] font-medium">{genai.headline}</h3>
            ) : null}
            {genai.exploring.length > 0 ? (
              <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
                {genai.exploring.map((item) => (
                  <li key={item}>
                    <Chip icon={skillIcon(item)}>{item}</Chip>
                  </li>
                ))}
              </ul>
            ) : null}
            {genai.projects.length > 0
              ? genai.projects.map((project) => (
                  <article key={project.slug} className="mt-4 border-t border-border pt-4">
                    <h4 className="m-0 font-medium">{project.title}</h4>
                    {project.overview ? (
                      <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">
                        {project.overview}
                      </p>
                    ) : null}
                  </article>
                ))
              : null}
          </Card>
        </Reveal>
      ) : null}
    </Section>
  )
}
