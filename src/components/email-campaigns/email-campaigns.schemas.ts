import { z } from 'zod'
import { isEmptyHtml } from '@/lib/sanitize-html'

export const composeCampaignSchema = z.object({
  subject: z.string().min(1, 'Enter a subject line'),
  targetType: z.enum(['all', 'selected']),
  contentHtml: z
    .string()
    .refine((value) => !isEmptyHtml(value), 'Write the email content'),
})

export type ComposeCampaignValues = z.infer<typeof composeCampaignSchema>
