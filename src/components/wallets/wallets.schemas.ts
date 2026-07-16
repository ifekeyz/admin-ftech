import { z } from 'zod'

export const manualTxnSchema = z.object({
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((v) => Number(v.replace(/[,\s]/g, '')) > 0, 'Enter a valid amount'),
  reason: z.string().min(1, 'A reason is required'),
})

export type ManualTxnValues = z.infer<typeof manualTxnSchema>

export const fundWalletSchema = z.object({
  debitAccountNumber: z.string().min(1, 'Select a debit account'),
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((v) => Number(v.replace(/[,\s]/g, '')) > 0, 'Enter a valid amount'),
  reason: z.string().min(1, 'A reason is required'),
})

export type FundWalletValues = z.infer<typeof fundWalletSchema>
