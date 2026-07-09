import { type ResponsiveColumn } from '@/components/common'
import type { Refund } from '@/types/refund'
import { REFUND_TYPE_LABELS } from './refund-labels.data'
import { RefundStatusBadge } from './refund-status-badge'

export const REFUND_COLUMNS: ResponsiveColumn<Refund>[] = [
  {
    key: 'id',
    header: 'Refund ID',
    primary: true,
    render: (r) => (
      <div className='flex flex-col'>
        <span className='font-semibold'>{r.id}</span>
        <span className='text-xs text-muted-foreground'>
          {r.originalTxnRef}
        </span>
      </div>
    ),
  },
  {
    key: 'userName',
    header: 'User/Business',
    render: (r) => r.userName,
  },
  {
    key: 'type',
    header: 'Type',
    render: (r) => REFUND_TYPE_LABELS[r.type],
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (r) => (
      <div className='flex flex-col'>
        <span>{r.amount}</span>
        <span className='text-xs text-muted-foreground'>{r.currency}</span>
      </div>
    ),
  },
  {
    key: 'reason',
    header: 'Reason',
    collapsible: true,
    render: (r) => r.reason,
  },
  {
    key: 'requestedAt',
    header: 'Requested',
    collapsible: true,
    render: (r) => r.requestedAt,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <RefundStatusBadge status={r.status} />,
  },
]
