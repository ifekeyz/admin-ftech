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
  kycVerified?: boolean
  accountType?: string
  hasSafeHavenAccount: boolean
  virtualAccounts?: {
    ngn: boolean
    usd: boolean
    eur: boolean
    gbp: boolean
  }
  createdAt?: string
}

export interface FieldAgentSummary {
  fullName: string
  position: string
  state: string
  accountManagerIdentity: string
}

export interface ReassignFieldAgentPayload {
  userId: string
  newAccountManagerIdentity: string
}

export interface FieldAgentUserStats {
  totalUsers: number
  completedUsers: number
  pendingUsers: number
  kycVerifiedUsers: number
  safeHavenUsers: number
  conversionRate: string
  accountTypes: {
    individual: number
    business: number
  }
  kycBreakdown: {
    none: number
    tier1: number
    tier2: number
    tier3: number
  }
  virtualAccounts: {
    ngn: number
    usd: number
    eur: number
    gbp: number
  }
}
