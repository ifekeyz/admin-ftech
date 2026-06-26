import type { KycStage } from './user'

export type TxnStatus = 'successful' | 'failed' | 'pending'

export interface TransactionUser {
  _id: string
  email: string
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
  userId: string
  user: TransactionUser
  transactionType: string
  status: TxnStatus
  amount: number
  reference?: string
  description?: string
  dateOfTransaction: string
  flagIssue: boolean
  dispute: { note: string }
}
