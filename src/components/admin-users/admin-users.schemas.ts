import { z } from 'zod'

export const createAdminSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z
    .string()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  role: z.string().min(1, 'Select a role'),
  status: z.string().min(1, 'Select a status'),
})

export type CreateAdminValues = z.infer<typeof createAdminSchema>
