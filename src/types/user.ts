export type KycStage = 'none' | 'tier1' | 'tier2' | 'tier3'

export type RevokeAccess = 'none' | 'suspend' | 'soft-block' | 'full-block'

export interface UserBasicInfo {
  firstName?: string
  lastName?: string
  middleName?: string
  phoneNumber?: string
  dob?: string
  bvn?: string
  nin?: string
}

export interface UserIdentityInfo {
  type?: string
  document?: string
  bvn?: string
}

export interface UserAddressInfo {
  type?: string
  document?: string
  postalCode?: string
}

export interface UserTransactionalPin {
  isBlocked?: boolean
  count?: number
}

export interface UserFacialInfo {
  image?: string
}

export interface UserReferral {
  referralCode?: string
  referredCustomers?: string[]
  referralBalance?: number
}

export interface UserKycDocument {
  submitted?: boolean
  verified?: boolean
  documentId?: string
  documentType?: string
}

export interface User {
  _id: string
  email: string
  accountType?: string
  isVerified: boolean
  isCompleted: boolean
  addedCard?: boolean
  sudoCardAdded?: boolean
  isSetPin?: boolean
  isSetBiometric?: boolean
  isTransactionPinSet?: boolean
  isNGNVirtualAccountSet?: boolean
  isUSDVirtualAccountSet?: boolean
  isEURVirtualAccountSet?: boolean
  isGBPVirtualAccountSet?: boolean
  enableNotification?: boolean
  kycStage?: KycStage
  kycDocument?: UserKycDocument
  basicInfo?: UserBasicInfo
  identityInfo?: UserIdentityInfo
  addressInfo?: UserAddressInfo
  transactionalPin?: UserTransactionalPin
  facialInfo?: UserFacialInfo
  referral?: UserReferral
  isBlockedForTransactions?: boolean
  fieldAgent?: string
  createdAt?: string
  updatedAt?: string
}

export interface UserListItem {
  id: string
  email: string
  fullName: string | null
  phoneNumber: string | null
  ngnAccountBalance: number
  isCompleted: boolean
  kycStage: KycStage
}

export interface SummaryDevice {
  _id: string
  deviceId: string
  platform: string
  trusted: boolean
  lastLoginAt: string
}

export interface SummaryBeneficiary {
  name?: string
  account_number?: string
  bank_name?: string
  bank_code?: string
}

export interface SummaryTransaction {
  _id: string
  transactionId: string
  transactionType: string
  status: string
  reference?: string
  description?: string
  amount: number
  dateOfTransaction: string
  narration?: string
  beneficiary?: SummaryBeneficiary
}

export interface UserSummary {
  personal: {
    email: string | null
    phone: string | null
    bvn: string | null
    nin: string | null
  } | null
  kyc: {
    isCompleted: boolean
    kycStage: KycStage
  } | null
  wallet: {
    accountNumber: string | null
    accountName: string | null
    bankName: string | null
    currency: string | null
    accountBalance: number | null
  } | null
  devices: SummaryDevice[] | null
  transactionHistory: SummaryTransaction[] | null
  revokeAccess?: RevokeAccess | null
  isBlockedForTransactions?: boolean
}

export interface SafeHavenAccount {
  _id: string
  accountNumber: string
  accountName: string
  accountType: string
  currencyCode: string
  accountBalance: number
  bookBalance: number
  status: string
  isSubAccount: boolean
  bvn?: string
  createdAt: string
  updatedAt: string
}

export interface AccountsParams {
  isSubAccount?: boolean
  page?: number
  limit?: number
}

export interface RevokeDeviceResult {
  userId: string
  deviceId: string
}

export interface RevokeAccessResult {
  userId: string
  revokeAccess: RevokeAccess
}

export interface EnablePndResult {
  userId: string
  isBlockedForTransactions: boolean
}
