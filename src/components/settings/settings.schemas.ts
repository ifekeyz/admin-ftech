import { z } from 'zod'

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
