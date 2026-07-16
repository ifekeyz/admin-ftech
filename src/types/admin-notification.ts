export const ADMIN_NOTIFICATION_PURPOSES = [
  'kyc-submission',
  'cac-registration',
  'fraud-alert',
  'third-party-low-balance',
  'failed-transaction',
] as const

export type AdminNotificationPurpose =
  (typeof ADMIN_NOTIFICATION_PURPOSES)[number]

export interface AdminNotification {
  _id: string
  email: string
  fullName: string
  isActive: boolean
  purpose: AdminNotificationPurpose
  createdAt: string
}

export interface CreateAdminNotificationPayload {
  email: string
  fullName: string
  isActive: boolean
  purpose: AdminNotificationPurpose
}

export type UpdateAdminNotificationPayload =
  Partial<CreateAdminNotificationPayload>
