import { z } from 'zod'

export const noteSchema = z.object({
  note: z.string().min(1, 'A note is required'),
})

export type NoteValues = z.infer<typeof noteSchema>

export const rejectKycSchema = z.object({
  reasonCode: z.string().min(1, 'Select a reason'),
  note: z.string().optional(),
})

export type RejectKycValues = z.infer<typeof rejectKycSchema>
