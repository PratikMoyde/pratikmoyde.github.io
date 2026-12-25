import { Check } from 'lucide-react'
import { m } from 'framer-motion'
import { type ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { projectPageCopy } from '../data/copy'
import { profile, profileText } from '../data/profile'
import { getProjectBySlug, projects } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { brandIcon } from '../lib/brandIcons'
import { isFilled } from '../lib/content'
import { EASE_OUT, REVEAL_DURATION_S, REVEAL_OFFSET_PX } from '../lib/motion'
import {
  isPublicProjectText,
  projectDisplayName,
  projectNeighbors,
  projectStatusLabel,
  publicProjectList,
} from '../lib/projectView'
import type { Project } from '../lib/schema'
import { Card } from '../components/ui/Card'
import { Chip } from '../components/ui/Chip'
import { ProjectArt } from '../components/ui/ProjectArt'
import { ProjectLinks } from '../components/ui/ProjectLinks'
import { Reveal } from '../components/ui/Reveal'
import { NotFoundPage } from './NotFoundPage'

function CaseSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section className="mt-12" aria-labelledby={id}>
      <h2 id={id} className="m-0 text-[length:var(--text-xl)] font-medium tracking-tight">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function SummaryMeta({ project }: { project: Project }) {
  const role = project.role && isPublicProjectText(project.role) ? project.role : ''
  const status = projectStatusLabel(project.status)
  const stack = publicProjectList(project.stack)

  return (
    <div className="flex flex-col gap-5">
      {role ? (
        <div>
          <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
            {projectPageCopy.role}
          </p>
          <p className="mt-2 mb-0 text-[length:var(--text-sm)]">{role}</p>
        </div>
      ) : null}
      {status ? (
        <div>
          <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
            {projectPageCopy.status}
          </p>
          <div className="mt-2">
            <Chip>{status}</Chip>
          </div>
        </div>
      ) : null}
      {stack.length > 0 ? (
        <div>
          <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
            {projectPageCopy.stack}
          </p>
          <ul className="mt-3 mb-0 flex list-none flex-wrap gap-2 p-0">
            {stack.map((item) => (
              <li key={item}>
                <Chip icon={brandIcon(item)}>{item}</Chip>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

function cameFromHome(state: unknown): boolean {
  return Boolean(state && typeof state === 'object' && 'fromHome' in state && state.fromHome === true)
}

function BackToProjects({ className }: { className: string }) {
  const location = useLocation()
  const navigate = useNavigate()
  const fromHome = cameFromHome(location.state)

  return (
    <a
      href="/#projects"
      className={className}
      onClick={(event) => {
        event.preventDefault()
        if (fromHome) {
          navigate(-1)
          return
        }
        navigate('/#projects')
      }}
    >
      {projectPageCopy.backToProjects}
    </a>
  )
}

export function ProjectPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const reduced = useReducedMotion()

  if (!project) {
    return <NotFoundPage />
  }

  const copy = projectPageCopy
  const name = projectDisplayName(project)
  const overview = isPublicProjectText(project.overview) ? project.overview : ''
  const features = (project.features ?? [])
    .map((group) => ({
      group: isPublicProjectText(group.group) ? group.group : '',
      items: publicProjectList(group.items),
    }))
    .filter((group) => isFilled(group.group) && group.items.length > 0)
  const architecture = publicProjectList(project.architecture)
  const engineering = publicProjectList(project.engineering)
  const services = publicProjectList(project.services)
  const deployment = publicProjectList(project.deployment)
  const role = project.role && isPublicProjectText(project.role) ? project.role : ''
  const status = projectStatusLabel(project.status)
  const stack = publicProjectList(project.stack)
  const ndaNote = profileText(profile.ndaNote)
  const detailProjects = projects.filter((item) => !item.placeholder)
  const { previous, next } = projectNeighbors(detailProjects, project.slug)

  return (
    <article
      key={project.slug}
      className="mx-auto w-full max-w-5xl px-[var(--space-page)] py-12 md:py-16"
    >
      <m.div
        initial={reduced ? false : { opacity: 0, y: REVEAL_OFFSET_PX }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : REVEAL_DURATION_S, ease: EASE_OUT }}
      >
        <BackToProjects className="inline-flex min-h-11 items-center text-sm text-accent no-underline" />
      </m.div>

      <div className="mt-6">
        <ProjectArt theme={project.theme} size="header" />
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,1fr)_16.5rem]">
        <m.div
          className="min-w-0"
          initial={reduced ? false : { opacity: 0, y: REVEAL_OFFSET_PX }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : REVEAL_DURATION_S, ease: EASE_OUT }}
        >
          <header>
            <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
              {copy.caseStudy}
            </p>
            <h1
              id={copy.headingId}
              className="mt-3 mb-0 text-[length:var(--text-2xl)] font-medium tracking-tight"
            >
              {name}
            </h1>
            <div className="mt-5 md:hidden">
              {role ? (
                <p className="m-0 text-[length:var(--text-sm)] text-muted">{role}</p>
              ) : null}
              {status ? (
                <div className={`flex flex-wrap items-center gap-2 ${role ? 'mt-3' : ''}`}>
                  <Chip>{status}</Chip>
                </div>
              ) : null}
              {stack.length > 0 ? (
                <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2 p-0">
                  {stack.map((item) => (
                    <li key={item}>
                      <Chip icon={brandIcon(item)}>{item}</Chip>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </header>

          {overview ? (
            <Reveal>
              <CaseSection id={copy.overviewId} title={copy.overview}>
                <p className="m-0 max-w-3xl text-[length:var(--text-base)] text-muted">{overview}</p>
              </CaseSection>
            </Reveal>
          ) : null}

          {architecture.length > 0 ? (
            <Reveal>
              <CaseSection id={copy.architectureId} title={copy.architecture}>
                <ol className="project-architecture m-0 list-none p-0">
                  {architecture.map((item, index) => (
                    <li key={item}>
                      <span className="project-architecture-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </CaseSection>
            </Reveal>
          ) : null}

          {project.links && project.links.length > 0 ? (
            <Reveal>
              <CaseSection id="project-links" title={copy.links}>
                <ProjectLinks links={project.links} />
              </CaseSection>
            </Reveal>
          ) : null}

          {ndaNote ? (
            <Reveal>
              <Card className="mt-8 p-5">
                <p className="m-0 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
                  {copy.ndaTitle}
                </p>
                <p className="mt-3 mb-0 max-w-3xl text-[length:var(--text-sm)] text-muted">{ndaNote}</p>
                <Link
                  to={copy.walkthroughHref}
                  className="btn btn-primary mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-4 text-sm font-medium text-accent-fg no-underline"
                >
                  {copy.walkthrough}
                </Link>
              </Card>
            </Reveal>
          ) : null}

          {features.length > 0 ? (
            <CaseSection id={copy.functionalityId} title={copy.functionality}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {features.map((group, index) => (
                  <Reveal key={group.group} delay={index * 0.04} className="min-w-0">
                    <Card className="h-full p-5">
                      <h3 className="m-0 text-[length:var(--text-base)] font-medium">{group.group}</h3>
                      <ul className="mt-3 mb-0 list-disc space-y-1.5 pl-5 text-[length:var(--text-sm)]">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </CaseSection>
          ) : null}

          {engineering.length > 0 ? (
            <Reveal>
              <CaseSection id={copy.engineeringId} title={copy.engineering}>
                <ul className="m-0 list-disc space-y-2 pl-5 text-[length:var(--text-sm)]">
                  {engineering.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </CaseSection>
            </Reveal>
          ) : null}

          {services.length > 0 ? (
            <Reveal>
              <CaseSection id={copy.servicesId} title={copy.services}>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {services.map((item) => (
                    <li key={item}>
                      <Chip icon={brandIcon(item)}>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </CaseSection>
            </Reveal>
          ) : null}

          {deployment.length > 0 ? (
            <Reveal>
              <CaseSection id={copy.deploymentId} title={copy.deployment}>
                <ul className="project-checklist m-0 list-none p-0">
                  {deployment.map((item) => (
                    <li key={item}>
                      <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CaseSection>
            </Reveal>
          ) : null}

          <nav className="mt-14 border-t border-border pt-8" aria-label={copy.pagerLabel}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              {previous ? (
                <Link
                  to={`/projects/${previous.slug}`}
                  className="inline-flex min-h-11 max-w-full flex-col justify-center no-underline"
                >
                  <span className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
                    {copy.previous}
                  </span>
                  <span className="mt-1 text-accent">{projectDisplayName(previous)}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  to={`/projects/${next.slug}`}
                  className="inline-flex min-h-11 max-w-full flex-col justify-center no-underline sm:items-end sm:text-right"
                >
                  <span className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.14em] text-muted">
                    {copy.next}
                  </span>
                  <span className="mt-1 text-accent">{projectDisplayName(next)}</span>
                </Link>
              ) : null}
            </div>
            <BackToProjects className="mt-6 inline-flex min-h-11 items-center text-sm text-accent no-underline" />
          </nav>
        </m.div>

        <aside className="hidden md:block" aria-label={copy.summaryLabel}>
          <div className="sticky top-[calc(var(--nav-height)+1.25rem)]">
            <m.div
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0 : REVEAL_DURATION_S, ease: EASE_OUT }}
            >
              <Card className="p-5">
                <SummaryMeta project={project} />
              </Card>
            </m.div>
          </div>
        </aside>
      </div>
    </article>
  )
}
