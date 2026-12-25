import { filledList, isFilled } from '../lib/content'
import type { GenAIStatus, Project } from '../lib/schema'

export type GenAI = {
  status: GenAIStatus
  headline: string
  exploring: string[]
  note: string
  projects: Project[]
}

export const genai: GenAI = {
  status: 'building',
  headline: 'AI-assisted development',
  exploring: filledList([
    'Cursor',
    'GitHub Copilot',
    'Claude',
    'ChatGPT',
    'AI coding assistants',
  ]),
  note: 'I actively use Cursor, GitHub Copilot, Claude, ChatGPT, and similar tools to speed up implementation, debugging, and documentation. Architecture decisions, code review, and production quality remain engineer-owned.',
  projects: [],
}

export function hasGenAIContent(value: GenAI): boolean {
  return isFilled(value.headline) || value.exploring.length > 0 || value.projects.length > 0
}
