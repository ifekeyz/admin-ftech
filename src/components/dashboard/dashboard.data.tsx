import KycIcon from '@/assets/svgs/KycIcon'

export interface StatCardData {
  label: string
  value: string
  icon?: React.ReactNode
}

export const STATS: StatCardData[] = [
  { label: 'Transaction Volume', value: '₦ 250,000.00' },
  {
    label: 'KYC Queue',
    value: '348',
    icon: (
      <span className='size-8'>
        <KycIcon />
      </span>
    ),
  },
  { label: 'Pending Approvals', value: '56' },
]

export type LoanStatus = 'At Risk' | 'Overdue'

export interface LoanRow {
  id: string
  loanId: string
  user: string
  amount: string
  dueDate: string
  status: LoanStatus
}

export const LOAN_SUMMARY = { atRisk: 20, overdue: 16 }

export const LOANS: LoanRow[] = [
  {
    id: '1',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦20,000',
    dueDate: '1 Mar',
    status: 'At Risk',
  },
  {
    id: '2',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦10,000',
    dueDate: '1 Apr',
    status: 'Overdue',
  },
  {
    id: '3',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦6,000',
    dueDate: '1 Mar',
    status: 'At Risk',
  },
  {
    id: '4',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦8,000',
    dueDate: '1 Apr',
    status: 'Overdue',
  },
  {
    id: '5',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦8,000',
    dueDate: '1 Apr',
    status: 'Overdue',
  },
]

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
