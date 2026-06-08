import { z } from 'zod'

export const updateContactSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[0-9+\s-]{7,15}$/, 'Enter a valid phone number'),
})

export type UpdateContactValues = z.infer<typeof updateContactSchema>
