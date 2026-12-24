import { z } from 'zod'

export const projectStatusSchema = z.enum(['shipped', 'in-progress'])
export const projectTierSchema = z.enum(['featured', 'more'])
export const projectThemeSchema = z.enum([
  'community',
  'safety',
  'iot',
  'merchant',
  'network',
  'scoring',
  'booking',
  'commerce',
  'scan',
])
export const genaiStatusSchema = z.enum(['learning', 'building', 'shipped'])

export const featureGroupSchema = z.object({
  group: z.string(),
  items: z.array(z.string()),
})

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  theme: projectThemeSchema,
  tier: projectTierSchema,
  status: projectStatusSchema.optional(),
  role: z.string().optional(),
  overview: z.string(),
  features: z.array(featureGroupSchema).optional(),
  engineering: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
  deployment: z.array(z.string()).optional(),
  stack: z.array(z.string()),
})

export type Project = z.infer<typeof projectSchema>
export type ProjectStatus = z.infer<typeof projectStatusSchema>
export type ProjectTier = z.infer<typeof projectTierSchema>
export type ProjectTheme = z.infer<typeof projectThemeSchema>
export type GenAIStatus = z.infer<typeof genaiStatusSchema>
