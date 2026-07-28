export type NotificationAudience = 'all' | 'selected'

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
}

export interface SendNotificationPayload {
  title: string
  body: string
  audience: NotificationAudience
  recipients?: NotificationRecipient[]
  totalCustomers?: number
}
