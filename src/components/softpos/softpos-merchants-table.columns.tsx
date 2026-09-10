import { StackedDateTime, type ResponsiveColumn } from '@/components/common'
import { DASH, formatNaira } from '@/lib/utils'
import type { SoftposCustomer } from '@/types/softpos'

function merchantName(row: SoftposCustomer): string {
  const name = [row.firstName, row.lastName].filter(Boolean).join(' ').trim()
  return name || row.email
}

export const SOFTPOS_MERCHANT_COLUMNS: ResponsiveColumn<SoftposCustomer>[] = [
  {
    key: 'merchant',
    header: 'Merchant',
    primary: true,
    headerClassName: 'w-[280px]',
    cellClassName: 'max-w-[280px]',
    render: (row) => (
      <div className='min-w-0'>
        <p className='truncate font-semibold text-foreground'>
          {merchantName(row)}
        </p>
        <p className='truncate text-xs text-muted-foreground'>{row.email}</p>
      </div>
    ),
  },
  {
    key: 'salesCount',
    header: 'Sales',
    headerClassName: 'w-[110px] whitespace-nowrap',
    render: (row) => row.salesCount.toLocaleString(),
  },
  {
    key: 'totalVolume',
    header: 'Total volume',
    headerClassName: 'w-[160px] whitespace-nowrap',
    render: (row) => (
      <span className='font-semibold text-foreground'>
        {formatNaira(row.totalVolume)}
      </span>
    ),
  },
  {
    key: 'lastSaleAt',
    header: 'Last sale',
    collapsible: true,
    headerClassName: 'w-[150px] whitespace-nowrap',
    render: (row) =>
      row.lastSaleAt ? <StackedDateTime value={row.lastSaleAt} /> : DASH,
  },
]

export { merchantName }
