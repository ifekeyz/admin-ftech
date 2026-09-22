import { z } from 'zod'
import { ADMIN_NOTIFICATION_PURPOSES } from '@/types/admin-notification'

export const emailRecipientSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  fullName: z.string().min(1, 'Full name is required'),
  purpose: z.enum(ADMIN_NOTIFICATION_PURPOSES),
  isActive: z.boolean(),
})

export type EmailRecipientValues = z.infer<typeof emailRecipientSchema>

export const testUserSchema = z.object({
  email: z
    .string()
    .min(1, 'Email address is required')
    .pipe(z.email('Enter a valid email address')),
  fullName: z.string().min(1, 'Full name is required'),
})

export type TestUserValues = z.infer<typeof testUserSchema>

export const editFeeSchema = z.object({
  feeType: z.string().min(1, 'Fee type is required'),
  value: z.string().min(1, 'Value is required'),
})

export type EditFeeValues = z.infer<typeof editFeeSchema>

export const editSystemConfigSchema = z.object({
  sessionTimeout: z.string().min(1, 'Required'),
  maxLoginAttempts: z.string().min(1, 'Required'),
  approvalThreshold: z.string().min(1, 'Required'),
})

export type EditSystemConfigValues = z.infer<typeof editSystemConfigSchema>
