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

const emailField = z
  .string()
  .min(1, 'Email address is required')
  .refine((value) => z.email().safeParse(value).success, {
    message: 'Enter a valid email address',
  })

const newPasswordField = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[a-z]/, 'Include a lowercase letter')
  .regex(/[A-Z]/, 'Include an uppercase letter')
  .regex(/\d/, 'Include a number')
  .regex(/[^A-Za-z0-9]/, 'Include a special character')

const codeField = z
  .string()
  .min(1, 'One-time passcode is required')
  .regex(/^\d{6}$/, 'Enter the 6-digit code')

export const forgotPasswordSchema = z.object({
  email: emailField,
})

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    code: codeField,
    newPassword: newPasswordField,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: newPasswordField,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: 'New password must be different from the current one',
    path: ['newPassword'],
  })

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>

export const otpCodeSchema = z.object({ code: codeField })

export type OtpCodeValues = z.infer<typeof otpCodeSchema>
