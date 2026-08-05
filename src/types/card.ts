export type CardForm = 'virtual' | 'physical'

export type CardStatus =
  | 'inactive'
  | 'active'
  | 'frozen'
  | 'blocked'
  | 'lost_stolen'
  | 'expired'
  | 'terminated'

export type CardChannel = 'atm' | 'pos' | 'web' | 'international'

export interface CardLimits {
  perTransaction: string
  daily: string
  monthly: string
  channels: Record<CardChannel, boolean>
}

export interface CardOwner {
  id: string
  name: string
  kycTier: string
  phone: string
  email: string
  verified: boolean
}

export interface CardRow {
  id: string
  maskedPan: string
  scheme: string
  cardholder: string
  ownerId: string
  currency: string
  form: CardForm
  status: CardStatus
  issuedAt: string
  expiry: string
}

export interface CardDetail extends CardRow {
  owner: CardOwner
  billingAddress: string
  limits?: CardLimits
  revealedAt: string | null
}

export type CardActivityResult = 'approved' | 'declined' | 'success' | 'applied'

export interface CardActivityEvent {
  id: string
  timestamp: string
  event: string
  amount: string
  channel: string
  result: CardActivityResult
  actor: string
  ref: string
}

export type CardAction =
  | 'block'
  | 'unblock'
  | 'freeze'
  | 'unfreeze'
  | 'terminate'
  | 'reissue'
  | 'adjust-limits'
  | 'reset-pin'
  | 'freeze-channels'

export type CardActionRequestStatus =
  | 'awaiting-checker'
  | 'approved'
  | 'rejected'

export interface CardApiUser {
  _id: string
  email: string
  firstName: string
  lastName: string
  fullName: string
  phoneNumber: string
  isVerified: boolean
  kycStage: string
}

export interface CardBillingAddress {
  line1?: string
  line2?: string
  city?: string
  state?: string
  country?: string
  postalCode?: string
}

export interface CardApiInfo {
  sudoCardId: string
  type: CardForm
  currency: string
  brand: string
  status: string
  expiryMonth: string
  expiryYear: string
  billingAddress: CardBillingAddress | null
  createdAt: string
  revealedAt?: string
  last4?: string
}

export interface CardListItem {
  user: CardApiUser
  userId: string
  sudoCustomerId: string
  fullName: string
  card: CardApiInfo
}

export type CardCurrency = 'USD' | 'NGN' | 'GBP' | 'EUR'

export interface CardListParams {
  page?: number
  limit?: number
  last4?: string
  currency?: CardCurrency
}
