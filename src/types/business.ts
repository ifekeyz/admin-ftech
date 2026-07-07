import type { KycStage } from './user'
import type { Transaction } from './transaction'

export type RegType = 'ltd_rc' | 'enterprise' | 'sole_prop'

export type RiskLevel = 'Low' | 'Medium' | 'High'

export type BusinessStatus = 'active' | 'under_review' | 'pnd_active'

export type WalletCurrency = 'NGN' | 'USD' | 'GBP' | 'EUR'

export interface BusinessAccountRow {
  id: string
  businessName: string
  accountNumber: string
  regType: RegType
  kycStage: KycStage
  walletsHeld: WalletCurrency[]
  risk: RiskLevel
  status: BusinessStatus
}

export interface BusinessDetails {
  legalName: string
  tradingName: string
  rcNumber: string
  businessType: string
  industry: string
  tin: string
  incorporationDate: string
  registeredAddress: string
  primaryAccountNumber: string
  onboardedAt: string
}

export interface KycChecklistItem {
  item: string
  detail: string
}

export interface Director {
  name: string
  role: string
  bvn?: string
  nin?: string
  shareholding: string
  isPep: boolean
  verification: string
}

export type PndStatus = 'none' | 'partial' | 'full'

export type WalletAccountStatus = 'active' | 'frozen' | 'closed'

export interface WalletBalance {
  currency: WalletCurrency
  ledgerBalance: string
  availableBalance: string
  holdsLien: string
  pndStatus: PndStatus
  accountStatus: WalletAccountStatus
  hasHold: boolean
  lastMovement: string
}

export type PndScope = 'full' | 'partial'

export type PndReason =
  | 'fraud_suspicion'
  | 'regulatory_court_order'
  | 'chargeback_dispute'
  | 'compliance_aml_edd'
  | 'customer_request'

export type WalletAction =
  | 'place-pnd'
  | 'lift-pnd'
  | 'freeze'
  | 'unfreeze'
  | 'place-hold'
  | 'release-hold'
  | 'manual-credit'
  | 'manual-debit'
  | 'close-account'

export interface BusinessDetail extends BusinessAccountRow {
  details: BusinessDetails
  kycChecklist: KycChecklistItem[]
  directors: Director[]
  wallets: WalletBalance[]
  transactions: Transaction[]
}
