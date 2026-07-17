import type {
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

export type FlagStatus = 'Under Review' | 'Flagged' | 'Investigating'

export interface FlaggedAccount {
  id: string
  name: string
  reason: string
  status: FlagStatus
}

export const FLAGGED_ACCOUNTS: FlaggedAccount[] = [
  {
    id: '1',
    name: 'John Doe',
    reason: 'Suspicious transaction',
    status: 'Under Review',
  },
  {
    id: '2',
    name: 'Aisha K',
    reason: 'Multiple failed attempts',
    status: 'Flagged',
  },
  {
    id: '3',
    name: 'Gbemisola Akanji',
    reason: 'AML flag',
    status: 'Investigating',
  },
  {
    id: '4',
    name: 'Aisha K',
    reason: 'Multiple failed attempts',
    status: 'Flagged',
  },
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
