export type KycStage = 'tier1' | 'tier2' | 'tier3'

export interface UserBasicInfo {
  firstName?: string
  lastName?: string
  middleName?: string
  phoneNumber?: string
  dob?: string
  bvn?: string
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

export interface User {
  _id: string
  email: string
  accountType?: string
  isVerified: boolean
  isCompleted: boolean
  addedCard?: boolean
  kycStage?: KycStage
  basicInfo?: UserBasicInfo
  identityInfo?: UserIdentityInfo
  addressInfo?: UserAddressInfo
  transactionalPin?: UserTransactionalPin
  createdAt?: string
  updatedAt?: string
}
