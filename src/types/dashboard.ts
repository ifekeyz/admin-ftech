export type TransactionVolumePeriod =
  | 'today'
  | '7days'
  | 'enter_date'
  | 'enter_year'
  | 'all_time'

export type TransactionVolumeCategory =
  | 'transfer'
  | 'vas'
  | 'conversion'
  | 'card'
  | 'printing'
  | 'other'

export interface TransactionVolumeParams {
  period?: TransactionVolumePeriod
  category?: TransactionVolumeCategory
  enterDate?: string
  enterYear?: string
}

export interface TransactionVolumeCategoryStats {
  count: number
  totalAmount: number
}

export type TransactionVolumeCategoryBreakdown = Record<
  TransactionVolumeCategory,
  TransactionVolumeCategoryStats
>

export interface TransactionVolumeTypeEntry {
  type: string
  count: number
  totalAmount: number
}

export interface TransactionVolumeSummary {
  filters: {
    period: TransactionVolumePeriod
    category?: TransactionVolumeCategory
    enterDate?: string
    enterYear?: string
  }
  totalCount: number
  totalAmount: number
  categoryBreakdown: TransactionVolumeCategoryBreakdown
  typeBreakdown: TransactionVolumeTypeEntry[]
}

export type CustomerSegment = 'personal' | 'business' | 'both'

export interface CapitalBaseSummary {
  personal: number
  business: number
  currency: string
}

export type ExposureCurrency = 'USD' | 'GBP' | 'EUR'

export interface CurrencyExposureEntry {
  currency: ExposureCurrency
  balance: number
  accountCount: number
}

export interface CustomerActivitySummary {
  activeCount: number
  inactiveCount: number
  monthLabel: string
}

export interface SegmentedVolumeSummary {
  segment: CustomerSegment
  totalAmount: number
  totalCount: number
  categoryBreakdown: TransactionVolumeCategoryBreakdown
  typeBreakdown: TransactionVolumeTypeEntry[]
}
