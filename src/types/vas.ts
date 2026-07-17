export type VasTransactionStatus = 'completed' | 'failed' | 'pending'

export interface VasTransactionUser {
  _id: string
  email: string
  accountType: string
  kycStage: string
  isVerified: boolean
  isCompleted: boolean
  phoneNumber: string
  firstName: string
  lastName: string
  fullName: string
}

export interface VasTransactionDispute {
  note: string
}

export interface VasTransactionItem {
  user: VasTransactionUser
  userId: string
  transactionId: string
  transactionObjectId: string
  transactionType: string
  status: VasTransactionStatus
  amount: number
  reference?: string
  description: string
  dateOfTransaction: string
  narration: string
  flagIssue: boolean
  dispute: VasTransactionDispute
}

export interface VasBreakdownEntry {
  count: number
  totalAmount: number
}

export type VasBreakdown = Record<string, VasBreakdownEntry>
