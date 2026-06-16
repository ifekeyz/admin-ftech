import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .refine((value) => z.email().safeParse(value).success, {
      message: 'Enter a valid email address',
    }),
  password: z.string().min(1, 'Password is required'),
})

export type LoginValues = z.infer<typeof loginSchema>

export const otpSchema = z.object({
  otp: z
    .string()
    .min(1, 'One-time passcode is required')
    .regex(/^\d{6}$/, 'Enter the 6-digit code'),
})

export type OtpValues = z.infer<typeof otpSchema>
