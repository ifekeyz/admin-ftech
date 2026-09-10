import {
  StackedDateTime,
  TruncateTooltip,
  type ResponsiveColumn,
} from '@/components/common'
import { formatCurrency } from '@/lib/utils'
import type { HeldFund } from '@/types/transaction-issue'

export const HELD_FUND_COLUMNS: ResponsiveColumn<HeldFund>[] = [
  {
    key: 'customer',
    header: 'Customer',
    primary: true,
    headerClassName: 'w-[260px]',
    render: (row) => (
      <div className='min-w-0'>
        <p className='truncate font-semibold text-foreground'>{row.fullName}</p>
        <p className='truncate text-xs text-muted-foreground'>{row.email}</p>
      </div>
    ),
  },
  {
    key: 'accountNumber',
    header: 'Account',
    headerClassName: 'w-[140px] whitespace-nowrap',
    render: (row) => row.accountNumber,
  },
  {
    key: 'amount',
    header: 'Amount held',
    headerClassName: 'w-[150px] whitespace-nowrap',
    render: (row) => (
      <span className='font-semibold text-foreground'>
        {formatCurrency(row.amount, row.currency)}
      </span>
    ),
  },
  {
    key: 'reference',
    header: 'Reference',
    headerClassName: 'w-[200px]',
    cellClassName: 'max-w-[200px]',
    render: (row) => <TruncateTooltip value={row.reference} />,
  },
  {
    key: 'createdAt',
    header: 'Date held',
    collapsible: true,
    headerClassName: 'w-[150px] whitespace-nowrap',
    render: (row) => <StackedDateTime value={row.createdAt} />,
  },
]
