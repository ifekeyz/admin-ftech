import { type ResponsiveColumn } from '@/components/common'
import { TxnStatusText } from './txn-status-text'
import { TruncateTooltip } from './truncate-tooltip'
import { type TransactionRow } from './transactions.data'

export const TRANSACTION_COLUMNS: ResponsiveColumn<TransactionRow>[] = [
  {
    key: 'reference',
    header: 'Reference',
    collapsible: true,
    headerClassName: 'w-[150px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.reference} />,
  },
  {
    key: 'user',
    header: 'User',
    primary: true,
    headerClassName: 'w-[240px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.user} />,
  },
  {
    key: 'amount',
    header: 'Amount',
    headerClassName: 'w-[160px] whitespace-nowrap',
    cellClassName: 'whitespace-nowrap font-medium',
    render: (r) => r.amount,
  },
  {
    key: 'channel',
    header: 'Channel',
    collapsible: true,
    headerClassName: 'w-[180px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.channel} />,
  },
  {
    key: 'status',
    header: 'Status',
    headerClassName: 'w-[120px]',
    render: (r) => <TxnStatusText status={r.status} />,
  },
  {
    key: 'date',
    header: 'Date',
    collapsible: true,
    headerClassName: 'w-[130px] whitespace-nowrap',
    cellClassName: 'whitespace-nowrap',
    render: (r) => (
      <div className='leading-tight'>
        <div>{r.date}</div>
        <div className='text-xs text-muted-foreground'>{r.time}</div>
      </div>
    ),
  },
]
