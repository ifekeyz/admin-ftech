import type { KycStage } from './user'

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

export interface WalletBalance {
  currency: WalletCurrency
  ledgerBalance: string
  availableBalance: string
  holdsLien: string
  pndStatus: PndStatus
  lastMovement: string
}

export type BusinessTxnType = 'credit' | 'debit' | 'vas' | 'other'
export type BusinessTxnStatus = 'success' | 'failed' | 'pending'

export interface BusinessTransactionRow {
  id: string
  dateTime: string
  type: BusinessTxnType
  channel: string
  amount: string
  currency: WalletCurrency
  counterparty: string
  status: BusinessTxnStatus
}

export type PndScope = 'full' | 'partial'

export type PndReason =
  | 'fraud_suspicion'
  | 'regulatory_court_order'
  | 'chargeback_dispute'
  | 'compliance_aml_edd'
  | 'customer_request'

export interface BusinessDetail extends BusinessAccountRow {
  details: BusinessDetails
  kycChecklist: KycChecklistItem[]
  directors: Director[]
  wallets: WalletBalance[]
  transactions: BusinessTransactionRow[]
}
