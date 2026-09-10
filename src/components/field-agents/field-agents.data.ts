export interface FieldAgentRow {
  id: string
  name: string
  position: string
  location: string
  phoneNumber: string
  totalUsers: number
  safeHavenUsers: number
  pendingUsers: number
  conversionRate: string
}

export interface OnboardedUserRow {
  id: string
  name: string
  email: string
  phoneNumber: string
  kycTier: string
  kycVerified: boolean
  accountType: string
  isCompleted: boolean
  hasSafeHavenAccount: boolean
  virtualAccountCurrencies: string[]
  createdAt: string
}
