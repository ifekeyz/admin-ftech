export interface FieldAgentStats {
  totalUsers: number
  safeHavenUsers: number
  pendingUsers: number
  conversionRate: string
}

export interface FieldAgent {
  _id: string
  fullName: string
  email: string
  phoneNumber: string
  position: string
  state: string
  lga: string
  accountManagerIdentity: string
  createdAt: string
  stats: FieldAgentStats
}

export interface FieldAgentOnboardedUser {
  _id: string
  email: string
  firstName: string
  lastName: string
  phoneNumber: string
  kycStage: string
  isCompleted: boolean
  hasSafeHavenAccount: boolean
  createdAt: string
}

export interface FieldAgentSummary {
  fullName: string
  position: string
  state: string
  accountManagerIdentity: string
}
