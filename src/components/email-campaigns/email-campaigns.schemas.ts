import { z } from 'zod'

export const composeCampaignSchema = z
  .object({
    subject: z.string().min(1, 'Enter a subject line'),
    targetType: z.enum(['all', 'selected']),
    mode: z.enum(['builder', 'html']),
    headline: z.string().optional(),
    body: z.string().optional(),
    buttonLabel: z.string().optional(),
    buttonUrl: z.string().optional(),
    html: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.mode === 'builder') {
      if (!values.headline?.trim()) {
        ctx.addIssue({
          path: ['headline'],
          code: 'custom',
          message: 'Enter a headline',
        })
      }
      if (!values.body?.trim()) {
        ctx.addIssue({
          path: ['body'],
          code: 'custom',
          message: 'Enter the email message',
        })
      }
      if (values.buttonLabel?.trim() && !values.buttonUrl?.trim()) {
        ctx.addIssue({
          path: ['buttonUrl'],
          code: 'custom',
          message: 'Add a link for the button',
        })
      }
      if (
        values.buttonUrl?.trim() &&
        !/^https?:\/\//i.test(values.buttonUrl.trim())
      ) {
        ctx.addIssue({
          path: ['buttonUrl'],
          code: 'custom',
          message: 'Enter a full URL starting with https://',
        })
      }
    } else if (!values.html?.trim()) {
      ctx.addIssue({
        path: ['html'],
        code: 'custom',
        message: 'Enter the HTML for the email',
      })
    }
  })

export type ComposeCampaignValues = z.infer<typeof composeCampaignSchema>
