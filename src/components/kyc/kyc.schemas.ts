import { z } from 'zod'

export const rejectKycSchema = z.object({
  reasonCode: z.string().min(1, 'Select a reason'),
  note: z.string().optional(),
})

export type RejectKycValues = z.infer<typeof rejectKycSchema>
