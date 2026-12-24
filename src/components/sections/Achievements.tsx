import { Bluetooth, Layers, Radio, Smartphone, TabletSmartphone } from 'lucide-react'
import { achievements } from '../../data/achievements'
import { sectionCopy } from '../../data/copy'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const icons = [Smartphone, Bluetooth, Radio, Layers, TabletSmartphone]

export function Achievements() {
  const copy = sectionCopy.expertise

  if (achievements.length === 0) return null

  return (
    <Section id="expertise" labelledBy={copy.headingId} reveal={false}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} headingId={copy.headingId} />
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {achievements.map((item, index) => {
          const Icon = icons[index] ?? Layers
          return (
            <li key={item.title} className="min-w-0">
              <Reveal delay={index * 0.05} className="h-full">
                <Card className="h-full p-5">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-border text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 mb-0 text-[length:var(--text-base)] font-medium">{item.title}</h3>
                  <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">{item.body}</p>
                </Card>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
