import { type ResponsiveColumn } from '@/components/common'
import { CardStatusBadge } from './card-status-badge'
import { CardOwnerLink } from './card-owner-link'
import { type CardRow } from '@/types/card'

export const CARD_COLUMNS: ResponsiveColumn<CardRow>[] = [
  {
    key: 'maskedPan',
    header: 'Card',
    primary: true,
    render: (r) => (
      <div className='flex flex-col'>
        <span className='font-semibold'>{r.maskedPan}</span>
        <span className='text-xs text-muted-foreground'>{r.scheme}</span>
      </div>
    ),
  },
  {
    key: 'cardholder',
    header: 'Cardholder',
    render: (r) => <CardOwnerLink row={r} />,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <CardStatusBadge status={r.status} />,
  },
  {
    key: 'expiry',
    header: 'Expiry',
    collapsible: true,
    render: (r) => r.expiry,
  },
]
