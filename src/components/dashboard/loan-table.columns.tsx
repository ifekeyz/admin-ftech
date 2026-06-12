import { cn } from '@/lib/utils'
import { type LoanRow, type LoanStatus } from './dashboard.data'
import { type ResponsiveColumn } from '@/components/common'

const STATUS_COLOR: Record<LoanStatus, string> = {
  'At Risk': 'text-[#D64550]',
  Overdue: 'text-[#E08A3C]',
}

export const DASHBOARD_LOAN_COLUMNS: ResponsiveColumn<LoanRow>[] = [
  {
    key: 'loanId',
    header: 'Loan ID',
    collapsible: true,
    cellClassName: 'text-muted-foreground',
    render: (r) => r.loanId,
  },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'amount', header: 'Amount', render: (r) => r.amount },
  {
    key: 'dueDate',
    header: 'Due Date',
    collapsible: true,
    cellClassName: 'text-muted-foreground',
    render: (r) => r.dueDate,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => (
      <span className={cn('font-semibold', STATUS_COLOR[r.status])}>
        {r.status}
      </span>
    ),
  },
]
