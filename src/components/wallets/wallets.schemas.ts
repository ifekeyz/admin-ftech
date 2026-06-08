import { z } from 'zod'

export const freezeWalletSchema = z.object({
  reason: z.string().min(1, 'A reason is required'),
})

export type FreezeWalletValues = z.infer<typeof freezeWalletSchema>

export const manualTxnSchema = z.object({
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((v) => Number(v.replace(/[,\s]/g, '')) > 0, 'Enter a valid amount'),
  reason: z.string().min(1, 'A reason is required'),
})

export type ManualTxnValues = z.infer<typeof manualTxnSchema>
