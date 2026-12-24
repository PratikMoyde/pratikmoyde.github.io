import { sectionCopy } from '../../data/copy'
import { skills } from '../../data/skills'
import { skillIcon } from '../../lib/skillIcons'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const bentoSpan: Record<string, string> = {
  'Mobile Development': 'lg:col-span-2',
  Frontend: 'lg:col-span-2',
  'Backend Integration': 'lg:col-span-2',
  Tools: 'lg:col-span-2',
}

export function Skills() {
  const copy = sectionCopy.skills

  return (
    <Section id="skills" labelledBy={copy.headingId} reveal={false}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} headingId={copy.headingId} />
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {skills.map((group, index) => (
          <Reveal
            key={group.group}
            delay={index * 0.04}
            className={`self-start ${bentoSpan[group.group] ?? ''}`}
          >
            <Card spotlight className="p-5">
              <h3 className="m-0 text-[length:var(--text-base)] font-medium">{group.group}</h3>
              <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip icon={skillIcon(item)}>{item}</Chip>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
