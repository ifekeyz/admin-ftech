export type NotificationAudience = 'all' | 'selected'

export const NOTIFICATION_TYPES = [
  'transaction_alert',
  'kyc_update',
  'marketing',
] as const

export type NotificationType = (typeof NOTIFICATION_TYPES)[number]

export interface NotificationRecipient {
  id: string
  name: string
}

export interface SentNotification {
  id: string
  title: string
  body: string
  audience: NotificationAudience
  recipientCount: number
  sentAt: string
  recipients?: NotificationRecipient[]
  deliveryErrors?: string[]
}

export interface SendNotificationPayload {
  title: string
  body: string
  type: NotificationType
  audience: NotificationAudience
  recipients?: NotificationRecipient[]
  totalCustomers?: number
}

export interface SendNotificationApiPayload {
  userId?: string
  userIds?: string[]
  title: string
  body: string
  type: NotificationType
  data?: Record<string, string>
}

export interface BroadcastNotificationPayload {
  title: string
  body: string
  type: NotificationType
}

export interface PushNotificationResult {
  ok: boolean
  sent?: number
  failed?: number
  queued?: number
  errors?: string[]
  message?: string
}
