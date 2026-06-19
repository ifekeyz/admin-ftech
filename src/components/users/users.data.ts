import type { RevokeAccess } from '@/types/user'

export type KycTier = 'None' | 'Tier 1' | 'Tier 2' | 'Tier 3'

export interface UserRow {
  id: string
  name: string
  email: string
  phone: string
  kyc: KycTier
  walletBalance: string
}

export interface LinkedDevice {
  id: string
  name: string
  lastSeen: string
}

export type TransactionStatus = 'Successful' | 'Failed' | 'Pending'

export interface UserTransaction {
  id: string
  date: string
  type: string
  amount: string
  status: TransactionStatus
}

export interface UserDetail {
  id: string
  name: string
  initials: string
  status: RevokeAccess
  locked: boolean
  personal: {
    email: string
    phone: string
    bvn: string
    nin: string
  }
  kyc: {
    tier: KycTier
    completed: boolean
  }
  wallet: {
    available: string
    accountName: string
    accountNumber: string
    bankName: string
  }
  devices: LinkedDevice[]
  transactions: UserTransaction[]
}
