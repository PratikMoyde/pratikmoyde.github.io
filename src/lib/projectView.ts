import { projectPageCopy, sectionCopy } from '../data/copy'
import { cleanText, isFilled } from './content'
import type { Project, ProjectStatus } from './schema'

const INTERNAL_TEXT =
  /(localhost|127\.0\.0\.1|192\.168\.|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|file:\/\/|\/api\/[a-z0-9/_-]+|```)/i

export function projectDisplayName(project: Project): string {
  const title = cleanText(project.title)
  return isFilled(title) ? title : projectPageCopy.confidentialName
}

export function projectStatusLabel(status: ProjectStatus | undefined): string {
  if (!status) return ''
  return sectionCopy.projects.status[status]
}

export function isPublicProjectText(value: string): boolean {
  const cleaned = cleanText(value)
  return isFilled(cleaned) && !INTERNAL_TEXT.test(cleaned)
}

export function publicProjectList(values: readonly string[] | undefined): string[] {
  if (!values) return []
  return values.map(cleanText).filter(isPublicProjectText)
}

export function extraStackLabel(count: number): string {
  return sectionCopy.projects.extraStack.replace('{count}', String(count))
}

export function projectNeighbors(list: readonly Project[], slug: string) {
  const index = list.findIndex((project) => project.slug === slug)
  if (index < 0) return { previous: undefined, next: undefined }
  return {
    previous: index > 0 ? list[index - 1] : undefined,
    next: index < list.length - 1 ? list[index + 1] : undefined,
  }
}
