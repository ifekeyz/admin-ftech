import type {
  BusinessStatus,
  BusinessTxnStatus,
  BusinessTxnType,
  PndReason,
  PndStatus,
  RegType,
  RiskLevel,
  WalletCurrency,
} from '@/types/business'

export const CURRENCY_SYMBOLS: Record<WalletCurrency, string> = {
  NGN: '₦',
  USD: '$',
  GBP: '£',
  EUR: '€',
}

export const REG_TYPE_LABELS: Record<RegType, string> = {
  ltd_rc: 'Ltd (RC)',
  enterprise: 'Enterprise',
  sole_prop: 'Sole prop',
}

export const BUSINESS_STATUS_LABELS: Record<BusinessStatus, string> = {
  active: 'Active',
  under_review: 'Under review',
  pnd_active: 'PND active',
}

export const BUSINESS_STATUS_STYLES: Record<BusinessStatus, string> = {
  active: 'bg-green-100 text-green-700',
  under_review: 'bg-amber-100 text-amber-700',
  pnd_active: 'bg-destructive/10 text-destructive',
}

export const RISK_LEVEL_COLORS: Record<RiskLevel, string> = {
  Low: 'text-[#2F9E44]',
  Medium: 'text-[#E08A3C]',
  High: 'text-[#E03131]',
}

export const PND_STATUS_LABELS: Record<PndStatus, string> = {
  none: 'None',
  partial: 'Partial PND',
  full: 'Full PND',
}

export const PND_STATUS_STYLES: Record<PndStatus, string> = {
  none: 'text-muted-foreground',
  partial: 'text-amber-600',
  full: 'text-destructive',
}

export const PND_REASON_OPTIONS: {
  value: PndReason
  label: string
  behaviour: string
}[] = [
  {
    value: 'fraud_suspicion',
    label: 'Fraud suspicion',
    behaviour: 'Debits blocked pending investigation; credits still allowed.',
  },
  {
    value: 'regulatory_court_order',
    label: 'Regulatory / court order',
    behaviour:
      'Mandated debit freeze; documented authority reference required.',
  },
  {
    value: 'chargeback_dispute',
    label: 'Chargeback / dispute',
    behaviour: 'Partial PND (lien) on the disputed amount only.',
  },
  {
    value: 'compliance_aml_edd',
    label: 'Compliance (AML/EDD)',
    behaviour: 'Debit block during enhanced due diligence.',
  },
  {
    value: 'customer_request',
    label: 'Customer request',
    behaviour: 'Protective self-requested block.',
  },
]

export const BUSINESS_TXN_TYPE_LABELS: Record<BusinessTxnType, string> = {
  credit: 'Credit',
  debit: 'Debit',
  vas: 'VAS',
  other: 'Other',
}

export const BUSINESS_TXN_STATUS_LABELS: Record<BusinessTxnStatus, string> = {
  success: 'Success',
  failed: 'Failed',
  pending: 'Pending',
}

export const BUSINESS_TXN_STATUS_STYLES: Record<BusinessTxnStatus, string> = {
  success: 'text-green-700',
  failed: 'text-destructive',
  pending: 'text-amber-600',
}
