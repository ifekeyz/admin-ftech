import type { KycStage } from './user'

export type TxnStatus = 'successful' | 'failed' | 'pending'

export interface TransactionUser {
  _id: string
  email: string
  accountType?: string
  kycStage: KycStage
  isVerified: boolean
  isCompleted: boolean
  phoneNumber: string
  firstName?: string
  lastName?: string
  fullName: string
}

export interface Transaction {
  transactionId: string
  transactionObjectId?: string
  userId: string
  user: TransactionUser
  transactionType: string
  status: string
  amount: number
  reference?: string
  description?: string
  narration?: string
  dateOfTransaction: string
  flagIssue: boolean
  dispute: { note: string }
}

export interface TransactionListParams {
  page?: number
  limit?: number
  status?: string
  transactionType?: string
  search?: string
  reference?: string
  amount?: number
  startDate?: string
  endDate?: string
}
