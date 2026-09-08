import type { Paginated } from '@/types/api'

export interface AgentLeaderboardRow {
  _id: string
  staffId: string
  fullName: string
  accountManagerIdentity: string
  totalEarnings: number
  transactionCount: number
}

export interface AgentReportsParams {
  fromDate?: string
  toDate?: string
}

export type AgentLeaderboard = Paginated<AgentLeaderboardRow>

export interface AgentReportStaff {
  id: string
  fullName: string
  accountManagerIdentity: string
  position: string
}

export interface AgentReportServiceSummary {
  _id: string
  total: number
  count: number
}

export interface AgentWithdrawal {
  _id: string
  staffId: string
  accountManagerIdentity: string
  periodMonth: string
  totalAmount: number
  status: string
  destinationAccountNumber?: string
  destinationBankName?: string
  transferReference?: string
  createdAt: string
  processedAt?: string
}

export interface AgentReport {
  staff: AgentReportStaff
  period: { fromDate: string | null; toDate: string | null }
  totalReferrals: number
  totalEarnings: number
  totalAvailable: number
  totalPending: number
  totalWithdrawn: number
  earningsByService: AgentReportServiceSummary[]
  withdrawalHistory: AgentWithdrawal[]
}
