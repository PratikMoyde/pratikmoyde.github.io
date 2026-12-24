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
  status: 'learning',
  headline: 'Extending mobile engineering into GenAI',
  exploring: filledList(['Python', 'Hugging Face', 'LangChain', 'RAG', 'LangGraph']),
  note: 'Interested in AI features inside React Native apps (assistants, retrieval, summarisation).',
  projects: [],
}

export function hasGenAIContent(value: GenAI): boolean {
  return isFilled(value.headline) || value.exploring.length > 0 || value.projects.length > 0
}
