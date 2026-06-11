import { type ResponsiveColumn } from '@/components/common'
import { TxnStatusText } from './txn-status-text'
import { type TransactionRow } from './transactions.data'

export const TRANSACTION_COLUMNS: ResponsiveColumn<TransactionRow>[] = [
  {
    key: 'reference',
    header: 'Reference',
    collapsible: true,
    render: (r) => r.reference,
  },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'amount', header: 'Amount', render: (r) => r.amount },
  {
    key: 'channel',
    header: 'Channel',
    collapsible: true,
    render: (r) => r.channel,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <TxnStatusText status={r.status} />,
  },
  { key: 'date', header: 'Date', collapsible: true, render: (r) => r.date },
]
