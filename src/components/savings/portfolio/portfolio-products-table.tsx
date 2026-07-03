import { useNavigate } from 'react-router-dom'
import { cn, formatNaira } from '@/lib/utils'
import Eye2Icon from '@/assets/svgs/Eye2Icon'
import type { PortfolioProductRow } from '@/types/savings'

interface PortfolioProductsTableProps {
  rows: PortfolioProductRow[]
  totalCustomers: number
  onView: (row: PortfolioProductRow) => void
  className?: string
}

function parseNaira(value: string): number {
  const num = parseFloat(value.replace(/[₦,]/g, ''))
  return Number.isNaN(num) ? 0 : num
}

export function PortfolioProductsTable({
  rows,
  totalCustomers,
  onView,
  className,
}: PortfolioProductsTableProps) {
  const navigate = useNavigate()

  const totalAum = rows.reduce((sum, r) => sum + parseNaira(r.totalAum), 0)
  const totalActivePlans = rows.reduce((sum, r) => sum + r.activePlans, 0)
  const totalMaturingPlans = rows.reduce(
    (sum, r) => sum + (typeof r.maturingInWindow === 'number' ? r.maturingInWindow : 0),
    0,
  )
  const totalMaturingValue = rows.reduce(
    (sum, r) =>
      sum + (typeof r.valueMaturingInWindow === 'string' ? parseNaira(r.valueMaturingInWindow) : 0),
    0,
  )

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table className='w-full min-w-[820px] border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {['Product', 'Active Plans / Customers', 'Total AUM', 'Maturing Soon', 'Action'].map(
              (h, i) => (
                <th
                  key={h}
                  className={`whitespace-nowrap px-5 py-4 font-bold ${i === 0 ? 'rounded-l-[8px]' : ''} ${i === 4 ? 'rounded-r-[8px]' : ''}`}
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.productId}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-5 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <button
                    type='button'
                    onClick={() => navigate(`/savings/products/${row.productId}`)}
                    className='text-left font-semibold text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
                  >
                    {row.label}
                  </button>
                  <span className='text-xs text-muted-foreground'>{row.type}</span>
                </div>
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <span>{row.activePlans.toLocaleString()} plans</span>
                  <span className='text-xs text-muted-foreground'>
                    {row.customers.toLocaleString()} customers
                  </span>
                </div>
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <span className='font-medium'>{row.totalAum}</span>
                  <span className='text-xs text-muted-foreground'>
                    {row.percentOfAum} of AUM
                  </span>
                </div>
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <span>
                    {typeof row.maturingInWindow === 'number'
                      ? `${row.maturingInWindow.toLocaleString()} plans`
                      : row.maturingInWindow}
                  </span>
                  <span className='text-xs text-muted-foreground'>
                    {row.valueMaturingInWindow}
                  </span>
                </div>
              </td>
              <td className='whitespace-nowrap px-5 py-4'>
                <button
                  type='button'
                  onClick={() => onView(row)}
                  className='inline-flex items-center gap-1.5 text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                >
                  <span className='size-5 text-[#031E3C]'>
                    <Eye2Icon />
                  </span>
                  View
                </button>
              </td>
            </tr>
          ))}
          <tr className='border-t-2 border-[#D2D2D2] bg-brand-50 font-bold'>
            <td className='px-5 py-4'>TOTAL</td>
            <td className='whitespace-nowrap px-5 py-4'>
              <div className='flex flex-col gap-0.5'>
                <span>{totalActivePlans.toLocaleString()} plans</span>
                <span className='text-xs font-normal text-muted-foreground'>
                  {totalCustomers.toLocaleString()}* customers
                </span>
              </div>
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              <div className='flex flex-col gap-0.5'>
                <span>{formatNaira(totalAum)}</span>
                <span className='text-xs font-normal text-muted-foreground'>
                  100% of AUM
                </span>
              </div>
            </td>
            <td className='whitespace-nowrap px-5 py-4'>
              <div className='flex flex-col gap-0.5'>
                <span>{totalMaturingPlans.toLocaleString()} plans</span>
                <span className='text-xs font-normal text-muted-foreground'>
                  {formatNaira(totalMaturingValue)}
                </span>
              </div>
            </td>
            <td className='px-5 py-4' />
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
