import type {
  NotificationAudience,
  NotificationType,
  SentNotification,
} from '@/types/customer-notification'
import type { SendNotificationValues } from './customer-notifications.schemas'

export const AUDIENCE_OPTIONS: { value: NotificationAudience; label: string }[] =
  [
    { value: 'all', label: 'All Customers' },
    { value: 'selected', label: 'Select Customers' },
  ]

export const TYPE_OPTIONS: { value: NotificationType; label: string }[] = [
  { value: 'transaction_alert', label: 'Transaction Alert' },
  { value: 'kyc_update', label: 'KYC Update' },
  { value: 'marketing', label: 'Marketing' },
]

export const TYPE_LABEL: Record<NotificationType, string> = {
  transaction_alert: 'Transaction Alert',
  kyc_update: 'KYC Update',
  marketing: 'Marketing',
}

export const SEND_NOTIFICATION_DEFAULT_VALUES: SendNotificationValues = {
  title: '',
  body: '',
  type: 'marketing',
  audience: 'all',
  recipientIds: [],
}

export const SENT_NOTIFICATIONS: SentNotification[] = [
  {
    id: '1',
    title: 'Scheduled maintenance tonight',
    body: 'The app will be briefly unavailable between 11pm and 1am WAT for scheduled maintenance.',
    audience: 'all',
    recipientCount: 24_355,
    sentAt: '2026-07-20T21:00:00.000Z',
  },
  {
    id: '2',
    title: 'New savings plan available',
    body: 'Try our new Flex Save plan with daily interest payouts — available now in the Savings tab.',
    audience: 'selected',
    recipientCount: 6,
    sentAt: '2026-07-15T13:30:00.000Z',
    recipients: [
      { id: 'u_1021', name: 'Dolapo Olanrewaju' },
      { id: 'u_1044', name: 'Chiamaka Eze' },
      { id: 'u_1099', name: 'Ibrahim Sule' },
      { id: 'u_1132', name: 'Grace Adeyemi' },
      { id: 'u_1178', name: 'Tunde Bakare' },
      { id: 'u_1203', name: 'Ngozi Umeh' },
    ],
  },
  {
    id: '3',
    title: 'Verify your KYC to unlock higher limits',
    body: 'Complete your Tier 2 verification to enjoy higher transaction and wallet limits.',
    audience: 'selected',
    recipientCount: 5,
    sentAt: '2026-07-08T09:15:00.000Z',
    recipients: [
      { id: 'u_2011', name: 'Femi Okonkwo' },
      { id: 'u_2054', name: 'Amaka Nwosu' },
      { id: 'u_2087', name: 'Samuel Etim' },
      { id: 'u_2120', name: 'Bisi Alabi' },
      { id: 'u_2166', name: 'Yusuf Danladi' },
    ],
  },
]
