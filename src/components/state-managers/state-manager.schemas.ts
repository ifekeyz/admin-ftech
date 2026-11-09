import { z } from 'zod'

export const registerStateManagerSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required'),
  email: z
    .string()
    .trim()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  phoneNumber: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(/^0\d{10}$/, 'Enter an 11-digit phone number, e.g. 08012345678'),
  state: z.string().min(1, 'Select a state'),
  lga: z.string().trim().min(1, 'LGA is required'),
})

export type RegisterStateManagerValues = z.infer<
  typeof registerStateManagerSchema
>

export const verifyStateManagerSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, 'Enter the verification code')
    .regex(/^\d{6}$/, 'Enter the 6-digit code'),
})

export type VerifyStateManagerValues = z.infer<typeof verifyStateManagerSchema>
