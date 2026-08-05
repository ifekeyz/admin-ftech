import { z } from 'zod'
import { NOTIFICATION_TYPES } from '@/types/customer-notification'

export const sendNotificationSchema = z
  .object({
    title: z
      .string()
      .min(1, 'Title is required')
      .max(80, 'Keep the title under 80 characters'),
    body: z
      .string()
      .min(1, 'Message is required')
      .max(500, 'Keep the message under 500 characters'),
    type: z.enum(NOTIFICATION_TYPES, { message: 'Select a notification type' }),
    audience: z.enum(['all', 'selected']),
    recipientIds: z.array(z.string()).optional(),
  })
  .refine(
    (v) => v.audience === 'all' || (v.recipientIds?.length ?? 0) > 0,
    { message: 'Select at least one customer', path: ['recipientIds'] },
  )

export type SendNotificationValues = z.infer<typeof sendNotificationSchema>
