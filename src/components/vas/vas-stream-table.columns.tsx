import { type ResponsiveColumn } from '@/components/common'
import type { VasTransaction } from '@/types/vas'
import { VAS_SERVICE_LABELS } from './vas-labels.data'
import { VasStatusBadge } from './vas-status-badge'
import { VasUserLink } from './vas-user-link'

export const VAS_STREAM_COLUMNS: ResponsiveColumn<VasTransaction>[] = [
  {
    key: 'id',
    header: 'Txn ID',
    primary: true,
    render: (r) => (
      <div className='flex flex-col'>
        <span className='font-semibold'>{r.id}</span>
        <span className='text-xs text-muted-foreground'>{r.timestamp}</span>
      </div>
    ),
  },
  {
    key: 'userName',
    header: 'User/Account',
    render: (r) => <VasUserLink txn={r} />,
  },
  {
    key: 'service',
    header: 'Service',
    render: (r) => (
      <div className='flex flex-col'>
        <span>{VAS_SERVICE_LABELS[r.service]}</span>
        <span className='text-xs text-muted-foreground'>{r.biller}</span>
      </div>
    ),
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (r) => r.amount,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <VasStatusBadge status={r.status} />,
  },
]
