export interface WalletAccountEntry {
  _id: string
  sourceId: string
  bankName: string
  accountNumber: string
  accountName: string
  currency: string
  accountBalance: number
  heldBalance: number
  createdAt: string
  isBusinessAccount: boolean
  isActive: boolean
  isBlocked: boolean
  isDeleted: boolean
  isFreezed: boolean
  holds: unknown[]
}

export interface WalletSearchResult {
  _id: string
  userId: {
    _id: string
    email: string
    basicInfo?: {
      phoneNumber?: string
      bvn?: string
      firstName?: string
      lastName?: string
      nin?: string
    }
  }
  account: WalletAccountEntry[]
}

export interface FundWalletPayload {
  accountNumber: string
  debitAccountNumber: string
  amount: number
  reason: string
}

export interface FundWalletResult {
  paymentReference: string
  accountNumber: string
  accountName: string
  debitAccountNumber: string
  amount: number
  reason: string
}
