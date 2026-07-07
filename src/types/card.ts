export type CardCurrency = 'naira' | 'dollar'

export type CardForm = 'virtual' | 'physical'

export type OwnerType = 'individual' | 'business'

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
  type: OwnerType
  kycTier: string
  phone: string
  email: string
}

export interface CardRow {
  id: string
  maskedPan: string
  scheme: string
  cardholder: string
  ownerId: string
  ownerType: OwnerType
  currency: CardCurrency
  form: CardForm
  linkedWallet: string
  status: CardStatus
  issuedAt: string
  expiry: string
  lastActivity: string
}

export interface CardDetail extends CardRow {
  owner: CardOwner
  limits: CardLimits
  tokenized: boolean
  tokenizationChannels: string[]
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
