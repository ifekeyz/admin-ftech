import { z } from 'zod'

export const createAdminSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  email: z
    .string()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.string().min(1, 'Select a role'),
})

export type CreateAdminValues = z.infer<typeof createAdminSchema>
