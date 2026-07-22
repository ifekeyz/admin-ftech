import { z } from 'zod'

const amountField = z
  .string()
  .min(1, 'Required')
  .refine((v) => Number(v.replace(/[^0-9.]/g, '')) > 0, 'Enter a valid amount')

export const adjustLimitsSchema = z.object({
  perTransaction: amountField,
  daily: amountField,
  monthly: amountField,
  reason: z.string().min(1, 'A reason is required'),
})

export type AdjustLimitsValues = z.infer<typeof adjustLimitsSchema>

export const ADJUST_LIMITS_FIELDS: {
  key: keyof Omit<AdjustLimitsValues, 'reason'>
  label: string
}[] = [
  { key: 'perTransaction', label: 'Per-transaction limit' },
  { key: 'daily', label: 'Daily limit' },
  { key: 'monthly', label: 'Monthly limit' },
]

export interface CardActionSuccessState {
  title: string
  description: string
}
