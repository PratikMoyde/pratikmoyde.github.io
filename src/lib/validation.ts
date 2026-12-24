import { z } from 'zod'
import { contactCopy } from '../data/copy'

export const PHONE_REQUIRED = false

export const contactFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, contactCopy.form.errors.name)
      .max(80, contactCopy.form.errors.name),
    email: z
      .string()
      .trim()
      .min(1, contactCopy.form.errors.email)
      .pipe(z.email({ error: contactCopy.form.errors.email })),
    phone: z.string().trim(),
    phoneCountry: z.string().trim(),
    message: z
      .string()
      .trim()
      .min(10, contactCopy.form.errors.message)
      .max(2000, contactCopy.form.errors.message),
  })
  .superRefine(async (values, ctx) => {
    const phone = values.phone.trim()
    if (!phone) {
      if (PHONE_REQUIRED) {
        ctx.addIssue({
          code: 'custom',
          path: ['phone'],
          message: contactCopy.form.errors.phone('this country', ''),
        })
      }
      return
    }

    const { validatePhone } = await import('./phone')
    const result = validatePhone(values.phoneCountry, phone)
    if (!result.valid) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: result.reason ?? contactCopy.form.errors.phone(values.phoneCountry, ''),
      })
    }
  })

export type ContactFormValues = z.infer<typeof contactFormSchema>

export type ContactFieldErrors = Partial<Record<keyof ContactFormValues, string>>

export function contactFieldErrors(error: z.ZodError<ContactFormValues>): ContactFieldErrors {
  const flattened = z.flattenError(error)
  const fieldErrors: ContactFieldErrors = {}

  for (const key of ['name', 'email', 'phone', 'phoneCountry', 'message'] as const) {
    const message = flattened.fieldErrors[key]?.[0]
    if (message) fieldErrors[key] = message
  }

  return fieldErrors
}
