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

export interface CapitalBaseSegment {
  count: number
  total: number
}

export interface CapitalBaseSummary {
  personal: CapitalBaseSegment
  business: CapitalBaseSegment
  both: CapitalBaseSegment
}

export type ExposureCurrency = 'USD' | 'GBP' | 'EUR'

export interface CurrencyExposureEntry {
  currency: ExposureCurrency
  totalCustomers: number
  totalBalance: number
}

export interface CustomerActivitySummary {
  activeCustomers: number
  inactiveCustomers: number
  totalCustomers: number
  activePercentage: number
}

export interface TodayVolumeSegment {
  count: number
  amount: number
}

export interface TodayVolumeSummary {
  personal: TodayVolumeSegment
  business: TodayVolumeSegment
}

export interface CurrencyVolumeParams {
  fromDate?: string
  toDate?: string
}

export interface CurrencyVolumeEntry {
  currency: string
  totalTransactions: number
  totalForeignVolume: number
  totalNgnVolume: number
  buyCount: number
  sellCount: number
}

export type RevenueGranularity = 'daily' | 'weekly' | 'monthly'

/** API request/response: the backend only returns daily rows. */
export interface RevenueTrendParams {
  fromDate: string
  toDate: string
}

export interface RevenueTrendDailyEntry {
  date: string
  revenue: number
  count: number
}

export interface RevenueTrendResponse {
  period: { fromDate: string; toDate: string }
  dailyRevenue: RevenueTrendDailyEntry[]
}

/** View-model built on the frontend from the daily rows. */
export interface RevenueTrendPoint {
  periodStart: string
  periodEnd: string
  revenue: number
  transactionCount: number
}

export interface RevenueTrendSummary {
  totalRevenue: number
  previousPeriodRevenue: number
  changePercentage: number
  points: RevenueTrendPoint[]
}
