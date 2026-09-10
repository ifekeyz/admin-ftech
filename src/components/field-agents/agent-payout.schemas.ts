import { z } from 'zod'

export const createAgentPayoutSchema = z.object({
  amount: z
    .string()
    .min(1, 'Enter a payout amount')
    .refine((value) => {
      const numeric = Number(value.replace(/[,\s]/g, ''))
      return Number.isFinite(numeric) && numeric > 0
    }, 'Enter a valid amount greater than zero'),
  reason: z.string().min(1, 'Enter a payout reason'),
  note: z.string().optional(),
})

export type CreateAgentPayoutValues = z.infer<typeof createAgentPayoutSchema>

export function parsePayoutAmount(value: string): number {
  return Number(value.replace(/[,\s]/g, ''))
}
