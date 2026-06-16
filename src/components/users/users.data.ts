export type KycStatus = 'Verified' | 'Pending' | 'Rejected'

export interface UserRow {
  id: string
  name: string
  email: string
  phone: string
  kyc: KycStatus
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
  locked: boolean
  personal: {
    email: string
    phone: string
    bvn: string
    nin: string
  }
  kyc: {
    status: KycStatus
    tier: string
  }
  wallet: {
    available: string
    ledger: string
  }
  devices: LinkedDevice[]
  transactions: UserTransaction[]
}
