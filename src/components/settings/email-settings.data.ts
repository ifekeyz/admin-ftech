import {
  ADMIN_NOTIFICATION_PURPOSES,
  type AdminNotificationPurpose,
} from '@/types/admin-notification'

export { ADMIN_NOTIFICATION_PURPOSES }
export type { AdminNotificationPurpose }

export const ADMIN_NOTIFICATION_PURPOSE_LABEL: Record<
  AdminNotificationPurpose,
  string
> = {
  'kyc-submission': 'KYC Submission',
  'cac-registration': 'CAC Registration',
  'fraud-alert': 'Fraud Alert',
  'third-party-low-balance': 'Third-Party Low Balance',
  'failed-transaction': 'Failed Transaction',
}
