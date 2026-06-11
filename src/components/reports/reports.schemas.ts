import { z } from 'zod'

export const generateReportSchema = z.object({
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  format: z.string().min(1, 'Select a format'),
})

export type GenerateReportValues = z.infer<typeof generateReportSchema>
