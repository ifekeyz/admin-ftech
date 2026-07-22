import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { FlaggedUserLink } from './flagged-user-link'
import { type FlaggedRow } from './flagged.mappers'

export const FLAGGED_COLUMNS: ResponsiveColumn<FlaggedRow>[] = [
  {
    key: 'userId',
    header: 'User',
    primary: true,
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate',
    render: (r) => <FlaggedUserLink userId={r.userId} userName={r.userName} />,
  },
  {
    key: 'feature',
    header: 'Feature',
    headerClassName: 'w-[160px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.feature} />,
  },
  {
    key: 'amount',
    header: 'Amount',
    headerClassName: 'w-[150px] whitespace-nowrap',
    cellClassName: 'whitespace-nowrap font-bold',
    render: (r) => r.amount,
  },
  {
    key: 'reference',
    header: 'Reference',
    collapsible: true,
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.reference} />,
  },
  {
    key: 'createdAt',
    header: 'Date',
    collapsible: true,
    headerClassName: 'w-[180px] whitespace-nowrap',
    cellClassName: 'whitespace-nowrap text-muted-foreground',
    render: (r) => r.createdAt,
  },
]
