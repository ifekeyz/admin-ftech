import type { KycStage, RevokeAccess, User } from './user'

export interface BusinessListItem {
  id: string
  email: string
  fullName: string | null
  phoneNumber: string | null
  businessName: string | null
  businessEmail: string | null
  businessAddress: string | null
  accountBalance: number
  isBusinessAccountActive: boolean
  isCompleted: boolean
  kycStage: KycStage
  isBlockedForTransactions: boolean
  revokeAccess: RevokeAccess
  createdAt: string
}

export interface BusinessAccountDetails {
  businessName?: string
  rcNumber?: string
  businessAddress?: string
  businessContact?: string
  businessEmail?: string
  phoneNumber?: string
}

export interface BusinessVirtualAccount {
  sourceId: string
  bankName: string
  accountNumber: string
  accountName: string
  currency: string
  accountBalance: number
  heldBalance: number
  isActive: boolean
  createdAt: string
}

export interface BusinessDevice {
  platform: string
  trusted: boolean
  lastLoginAt: string
}

export interface BusinessUser extends User {
  businessAccountDetails?: BusinessAccountDetails
  businessVirtualAccounts?: BusinessVirtualAccount[]
  isBusinessAccount?: boolean
  isBusinessAccountActive?: boolean
  isBlockedForTransactions?: boolean
  revokeAccess?: RevokeAccess
  devices?: BusinessDevice[]
}
