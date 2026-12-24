import { m } from 'framer-motion'
import { sectionCopy } from '../../data/copy'
import { experience } from '../../data/experience'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DURATION_SLOW_S, EASE_OUT } from '../../lib/motion'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Experience() {
  const copy = sectionCopy.experience
  const reduced = useReducedMotion()

  return (
    <Section id="experience" labelledBy={copy.headingId} reveal={false}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} headingId={copy.headingId} />
      <div className="timeline">
        <m.div
          className="timeline-line"
          aria-hidden="true"
          initial={reduced ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduced ? 0 : DURATION_SLOW_S, ease: EASE_OUT }}
        />
        <ol className="relative m-0 flex list-none flex-col gap-6 p-0">
          {experience.map((item, index) => (
            <li key={`${item.role}-${item.period}`} className="relative pl-8 md:pl-40">
              <span className="timeline-dot" aria-hidden="true" />
              <p className="mb-2 hidden font-mono text-[length:var(--text-xs)] text-muted md:absolute md:top-1 md:left-0 md:block md:w-28">
                {item.period}
              </p>
              <Reveal delay={index * 0.08}>
                <Card className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="m-0 text-[length:var(--text-lg)] font-medium">{item.role}</h3>
                    {item.current ? <Chip>{copy.current}</Chip> : null}
                  </div>
                  <p className="mt-1 mb-0 text-[length:var(--text-sm)] text-muted">
                    {item.org}
                    <span className="md:hidden"> · {item.period}</span>
                  </p>
                  {item.points.length > 0 ? (
                    <ul className="mt-3 mb-0 list-disc space-y-1.5 pl-5 text-[length:var(--text-sm)] text-fg">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
