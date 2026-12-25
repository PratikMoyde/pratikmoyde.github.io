import { z } from 'zod'

export const projectStatusSchema = z.enum(['shipped', 'in-progress'])
export const projectTierSchema = z.enum(['featured', 'more'])
export const projectThemeSchema = z.enum([
  'community',
  'chat',
  'safety',
  'iot',
  'merchant',
  'network',
  'scoring',
  'booking',
  'commerce',
  'scan',
  'placeholder',
])
export const genaiStatusSchema = z.enum(['learning', 'building', 'shipped'])

export const featureGroupSchema = z.object({
  group: z.string(),
  items: z.array(z.string()),
})

export const projectLinkSchema = z.object({
  label: z.string(),
  href: z.string().url(),
})

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  theme: projectThemeSchema,
  tier: projectTierSchema,
  status: projectStatusSchema.optional(),
  role: z.string().optional(),
  overview: z.string(),
  architecture: z.array(z.string()).optional(),
  features: z.array(featureGroupSchema).optional(),
  engineering: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
  deployment: z.array(z.string()).optional(),
  stack: z.array(z.string()),
  links: z.array(projectLinkSchema).optional(),
  placeholder: z.boolean().optional(),
})

export type Project = z.infer<typeof projectSchema>
export type ProjectStatus = z.infer<typeof projectStatusSchema>
export type ProjectTier = z.infer<typeof projectTierSchema>
export type ProjectTheme = z.infer<typeof projectThemeSchema>
export type ProjectLink = z.infer<typeof projectLinkSchema>
export type GenAIStatus = z.infer<typeof genaiStatusSchema>
