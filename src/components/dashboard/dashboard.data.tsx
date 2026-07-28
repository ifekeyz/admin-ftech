import type {
  CustomerSegment,
  TransactionVolumeCategory,
  TransactionVolumePeriod,
} from '@/types/dashboard'

export const TRANSACTION_VOLUME_PERIOD_OPTIONS: {
  value: TransactionVolumePeriod
  label: string
}[] = [
  { value: 'today', label: 'Today' },
  { value: '7days', label: '7 Days' },
  { value: 'all_time', label: 'All Time' },
  { value: 'enter_date', label: 'Date' },
  { value: 'enter_year', label: 'Year' },
]

export const TRANSACTION_VOLUME_CATEGORY_LABEL: Record<
  TransactionVolumeCategory,
  string
> = {
  transfer: 'Transfer',
  vas: 'VAS',
  conversion: 'Conversion',
  card: 'Card',
  printing: 'Printing',
  other: 'Other',
}

export const TRANSACTION_VOLUME_CATEGORY_COLOR: Record<
  TransactionVolumeCategory,
  string
> = {
  transfer: '#0B2545',
  card: '#4E6E96',
  vas: '#A1CF70',
  conversion: '#6B8A4B',
  printing: '#D2D2D2',
  other: '#ADADAD',
}

const CURRENT_YEAR = new Date().getFullYear()

export const TRANSACTION_VOLUME_YEAR_OPTIONS = Array.from(
  { length: 6 },
  (_, i) => String(CURRENT_YEAR - i),
)

export const CUSTOMER_SEGMENT_OPTIONS: {
  value: CustomerSegment
  label: string
}[] = [
  { value: 'personal', label: 'Personal' },
  { value: 'business', label: 'Business' },
  { value: 'both', label: 'Both' },
]

export interface HealthMetricData {
  label: string
  value: string
}

export const SYSTEM_HEALTH: HealthMetricData[] = [
  { label: 'Uptime:', value: '99.9%' },
  { label: 'API Latency:', value: '320ms' },
  { label: 'Error Rate:', value: '0.2%' },
]
