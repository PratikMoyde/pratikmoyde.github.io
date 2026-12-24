import { Link } from 'react-router-dom'
import { sectionCopy } from '../../data/copy'
import { featuredProjects, moreProjects, projects } from '../../data/projects'
import { extraStackLabel, projectDisplayName, projectStatusLabel } from '../../lib/projectView'
import type { Project } from '../../lib/schema'
import { Section } from '../layout/Section'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { ProjectArt } from '../ui/ProjectArt'
import { ProjectLinks } from '../ui/ProjectLinks'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

const STACK_PREVIEW = 4
const FEATURE_PREVIEW = 3

function ProjectStatus({ project }: { project: Project }) {
  const label = projectStatusLabel(project.status)
  if (!label) return null
  return <Chip>{label}</Chip>
}

function StackChips({ stack }: { stack: readonly string[] }) {
  const visibleStack = stack.slice(0, STACK_PREVIEW)
  const extra = stack.length - visibleStack.length
  if (visibleStack.length === 0) return null

  return (
    <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
      {visibleStack.map((item) => (
        <li key={item}>
          <Chip>{item}</Chip>
        </li>
      ))}
      {extra > 0 ? (
        <li>
          <Chip>{extraStackLabel(extra)}</Chip>
        </li>
      ) : null}
    </ul>
  )
}

function FeaturePreview({ project }: { project: Project }) {
  const copy = sectionCopy.projects
  const items = (project.features ?? []).flatMap((group) => group.items).slice(0, FEATURE_PREVIEW)
  if (items.length === 0) return null

  return (
    <div className="mt-4">
      <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
        {copy.features}
      </p>
      <ul className="mt-2 mb-0 list-disc space-y-1 pl-5 text-[length:var(--text-sm)] text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const copy = sectionCopy.projects
  const name = projectDisplayName(project)
  const overview = project.overview
  const status = projectStatusLabel(project.status)

  return (
    <li className="min-w-0">
      <Reveal delay={index * 0.05} className="h-full">
        <Card className="project-card card-interactive h-full">
          <Link
            to={`/projects/${project.slug}`}
            state={{ fromHome: true }}
            className="project-card-media"
            aria-label={name}
          >
            <ProjectArt theme={project.theme} size="card" />
          </Link>
          <div className="flex flex-1 flex-col p-5">
            {status ? (
              <div className="flex flex-wrap items-center gap-2">
                <ProjectStatus project={project} />
              </div>
            ) : null}
            <h3
              className={`${status ? 'mt-3' : 'mt-0'} mb-0 text-[length:var(--text-lg)] font-medium tracking-tight`}
            >
              <Link
                to={`/projects/${project.slug}`}
                state={{ fromHome: true }}
                className="inline-flex min-h-11 items-center text-fg no-underline hover:text-accent"
              >
                {name}
              </Link>
            </h3>
            {overview ? (
              <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">{overview}</p>
            ) : null}
            <FeaturePreview project={project} />
            <StackChips stack={project.stack} />
            <ProjectLinks links={project.links} className="mt-3" />
            <Link
              to={`/projects/${project.slug}`}
              state={{ fromHome: true }}
              className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-accent no-underline"
            >
              {copy.readCaseStudy}
            </Link>
          </div>
        </Card>
      </Reveal>
    </li>
  )
}

function MoreCard({ project, index }: { project: Project; index: number }) {
  const copy = sectionCopy.projects
  const name = projectDisplayName(project)
  const overview = project.overview
  const isPlaceholder = Boolean(project.placeholder)

  return (
    <li className="min-w-0">
      <Reveal delay={index * 0.04} className="h-full">
        <Card className="project-card project-card-compact h-full p-4">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start">
            <ProjectArt theme={project.theme} size="compact" />
            <div className="min-w-0 flex-1">
              {isPlaceholder ? (
                <p className="m-0 mb-2">
                  <Chip>{copy.placeholder}</Chip>
                </p>
              ) : null}
              <h3 className="m-0 text-[length:var(--text-base)] font-medium tracking-tight">
                {isPlaceholder ? (
                  name
                ) : (
                  <Link
                    to={`/projects/${project.slug}`}
                    state={{ fromHome: true }}
                    className="inline-flex min-h-11 items-center text-fg no-underline hover:text-accent"
                  >
                    {name}
                  </Link>
                )}
              </h3>
              {overview ? (
                <p className="mt-2 mb-0 text-[length:var(--text-sm)] text-muted">{overview}</p>
              ) : null}
              <FeaturePreview project={project} />
              <StackChips stack={project.stack} />
              <ProjectLinks links={project.links} className="mt-3" />
            </div>
          </div>
        </Card>
      </Reveal>
    </li>
  )
}

export function Projects() {
  const copy = sectionCopy.projects

  if (projects.length === 0) return null

  return (
    <Section id="projects" labelledBy={copy.headingId} reveal={false}>
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} headingId={copy.headingId} />
      {copy.subline ? (
        <Reveal>
          <p className="-mt-6 mb-8 max-w-3xl text-[length:var(--text-sm)] text-muted">{copy.subline}</p>
        </Reveal>
      ) : null}

      {featuredProjects.length > 0 ? (
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.slug} project={project} index={index} />
          ))}
        </ul>
      ) : null}

      {moreProjects.length > 0 ? (
        <div className={featuredProjects.length > 0 ? 'mt-12' : ''}>
          <h3
            id={copy.moreId}
            className="mb-5 mt-0 text-[length:var(--text-lg)] font-medium tracking-tight"
          >
            {copy.more}
          </h3>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {moreProjects.map((project, index) => (
              <MoreCard key={project.slug} project={project} index={index} />
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  )
}
