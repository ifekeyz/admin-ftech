import { type ResponsiveColumn } from '@/components/common'
import { LoanStatusText } from './loan-status-text'
import { type LoanRow } from './loans.data'

export const LOAN_COLUMNS: ResponsiveColumn<LoanRow>[] = [
  {
    key: 'loanId',
    header: 'Loan ID',
    collapsible: true,
    render: (r) => r.loanId,
  },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'amount', header: 'Amount', render: (r) => r.amount },
  { key: 'tenor', header: 'Tenor', collapsible: true, render: (r) => r.tenor },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <LoanStatusText status={r.status} />,
  },
  { key: 'date', header: 'Date', collapsible: true, render: (r) => r.date },
]
