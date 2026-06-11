export const SETTINGS_SECTIONS = [
  'Fee Configuration',
  'Feature Flags',
  'System Configuration',
] as const

export type SettingsSection = (typeof SETTINGS_SECTIONS)[number]

export interface FeeRow {
  id: string
  transactionType: string
  feeType: string
  value: string
}

export interface FeatureFlag {
  id: string
  name: string
  enabled: boolean
}

export interface SystemConfig {
  sessionTimeout: string
  maxLoginAttempts: string
  approvalThreshold: string
}

export const FEE_TYPES = ['Percentage', 'Flat Fee'] as const

export const FEE_CONFIG: FeeRow[] = [
  {
    id: '1',
    transactionType: 'Transfer',
    feeType: 'Percentage',
    value: '1.5%',
  },
  { id: '2', transactionType: 'Airtime', feeType: 'Flat Fee', value: '₦50' },
  {
    id: '3',
    transactionType: 'Bill Payment',
    feeType: 'Percentage',
    value: '2%',
  },
]

export const FEATURE_FLAGS: FeatureFlag[] = [
  { id: '1', name: 'Loan Module', enabled: true },
  { id: '2', name: 'Wallet Freeze', enabled: true },
  { id: '3', name: 'Transaction Reversal', enabled: false },
]

export const SYSTEM_CONFIG: SystemConfig = {
  sessionTimeout: '15 minutes',
  maxLoginAttempts: '5',
  approvalThreshold: 'N100,000',
}

export const SESSION_TIMEOUTS = [
  '5 minutes',
  '15 minutes',
  '30 minutes',
  '60 minutes',
] as const

export const MAX_LOGIN_ATTEMPTS = ['3', '5', '10'] as const

export const APPROVAL_THRESHOLDS = [
  'N50,000',
  'N100,000',
  'N500,000',
  'N1,000,000',
] as const
