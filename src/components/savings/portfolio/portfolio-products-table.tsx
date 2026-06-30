import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { PortfolioProductRow } from '@/types/savings'

interface PortfolioProductsTableProps {
  rows: PortfolioProductRow[]
  className?: string
}

export function PortfolioProductsTable({
  rows,
  className,
}: PortfolioProductsTableProps) {
  const navigate = useNavigate()

  const TOTAL_ROW: {
    totalAum: string
    accruedInterest: string
    activePlans: number
    customers: string
    maturingInWindow: number
    valueMaturingInWindow: string
    percentOfAum: string
  } = {
    totalAum: '₦9,695,000,000',
    accruedInterest: '₦110,540,000',
    activePlans: 125100,
    customers: '78,400*',
    maturingInWindow: 818,
    valueMaturingInWindow: '₦184,200,000',
    percentOfAum: '100%',
  }

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table
        className='w-full border-collapse text-sm'
        style={{ minWidth: 1000 }}
      >
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {[
              'Product',
              'Type',
              'Active Plans',
              'Customers',
              'Total AUM',
              'Accrued Interest',
              'Avg Balance',
              'Maturing in Window',
              'Value Maturing',
              '% of AUM',
            ].map((h, i) => (
              <th
                key={h}
                className={`whitespace-nowrap px-5 py-4 font-bold ${i === 0 ? 'rounded-l-[8px]' : ''} ${i === 9 ? 'rounded-r-[8px]' : ''}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.productId}
              onClick={() => navigate(`/savings/products/${row.productId}`)}
              className='cursor-pointer border-b border-[#F1F1F1] transition-colors hover:bg-muted/50 last:border-0'
            >
              <td className='px-5 py-4 font-semibold text-navy-700'>
                {row.label}
              </td>
              <td className='whitespace-nowrap px-5 py-4 text-muted-foreground'>
                {row.type}
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                {row.activePlans.toLocaleString()}
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                {row.customers.toLocaleString()}
              </td>
              <td className='whitespace-nowrap px-5 py-4 font-medium'>
                {row.totalAum}
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                {row.accruedInterest}
              </td>
              <td className='whitespace-nowrap px-5 py-4'>{row.avgBalance}</td>
              <td className='whitespace-nowrap px-5 py-4'>
                {typeof row.maturingInWindow === 'number'
                  ? row.maturingInWindow.toLocaleString()
                  : row.maturingInWindow}
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                {row.valueMaturingInWindow}
              </td>
              <td className='whitespace-nowrap px-5 py-4 text-muted-foreground'>
                {row.percentOfAum}
              </td>
            </tr>
          ))}
          <tr className='border-t-2 border-[#D2D2D2] bg-brand-50 font-bold'>
            <td className='px-5 py-4'>TOTAL</td>
            <td className='px-5 py-4 text-muted-foreground'>—</td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.activePlans.toLocaleString()}
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.customers}
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.totalAum}
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.accruedInterest}
            </td>
            <td className='px-5 py-4 text-muted-foreground'>—</td>
            <td className='whitespace-nowrap px-5 py-4'>
              {typeof TOTAL_ROW.maturingInWindow === 'number'
                ? TOTAL_ROW.maturingInWindow.toLocaleString()
                : TOTAL_ROW.maturingInWindow}
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.valueMaturingInWindow}
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              {TOTAL_ROW.percentOfAum}
            </td>
          </tr>
        </tbody>
      </table>
      <p className='px-5 py-3 text-xs text-muted-foreground'>
        * TOTAL Customers is de-duplicated. Balances refreshed every 60s ·
        Accrued interest as of last accrual run.
      </p>
    </div>
  )
}
