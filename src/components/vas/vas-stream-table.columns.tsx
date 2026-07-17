import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { cn } from '@/lib/utils'
import { VasStatusBadge } from './vas-status-badge'
import { VasUserLink } from './vas-user-link'
import { type VasTransactionRow } from './vas.data'

export const VAS_STREAM_COLUMNS: ResponsiveColumn<VasTransactionRow>[] = [
  {
    key: 'transactionId',
    header: 'Txn ID',
    primary: true,
    headerClassName: 'w-[200px]',
    cellClassName: 'truncate',
    render: (r) => (
      <div className='flex flex-col'>
        <TruncateTooltip value={r.transactionId} />
        <span className='text-xs text-muted-foreground'>{r.date}</span>
      </div>
    ),
  },
  {
    key: 'userName',
    header: 'User/Account',
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate',
    render: (r) => (
      <div className='flex flex-col'>
        <VasUserLink row={r} />
        <span className='truncate text-xs text-muted-foreground'>
          {r.userEmail}
        </span>
      </div>
    ),
  },
  {
    key: 'type',
    header: 'Type',
    collapsible: true,
    headerClassName: 'w-[160px]',
    cellClassName: 'truncate',
    render: (r) => r.type,
  },
  {
    key: 'amount',
    header: 'Amount',
    headerClassName: 'w-[140px] whitespace-nowrap',
    cellClassName: 'font-semibold whitespace-nowrap',
    render: (r) => r.amount,
  },
  {
    key: 'status',
    header: 'Status',
    headerClassName: 'w-[120px]',
    render: (r) => <VasStatusBadge status={r.status} />,
  },
  {
    key: 'flagged',
    header: 'Flagged',
    collapsible: true,
    headerClassName: 'w-[100px]',
    render: (r) => (
      <span
        className={cn(
          'font-medium',
          r.flagged ? 'text-destructive' : 'text-muted-foreground'
        )}
      >
        {r.flagged ? 'Yes' : 'No'}
      </span>
    ),
  },
]
