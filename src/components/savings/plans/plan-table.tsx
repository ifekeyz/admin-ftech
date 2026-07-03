import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { PlanRow, MaturityWindowTotal } from '@/types/savings'
import { PlanStatusBadge } from './plan-status-badge'

interface PlanTableProps {
  rows: PlanRow[]
  onView: (row: PlanRow) => void
  showProduct?: boolean
  windowTotal?: MaturityWindowTotal
  exceptionsOnly?: boolean
  className?: string
}

export function PlanTable({
  rows,
  onView,
  showProduct = false,
  windowTotal,
  exceptionsOnly = false,
  className,
}: PlanTableProps) {
  const navigate = useNavigate()

  const filtered = exceptionsOnly
    ? rows.filter((r) => r.daysLeft <= 0 && r.status !== 'completed')
    : rows

  const headers = [
    'Plan Ref',
    'Customer',
    ...(showProduct ? ['Product'] : []),
    'Principal',
    'Maturity Date',
    'What Happens',
    'Status',
    'Action',
  ]
  const lastIndex = headers.length - 1

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table className='w-full min-w-[820px] border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {headers.map((h, i) => (
              <th
                key={h}
                className={cn(
                  'whitespace-nowrap px-4 py-4 font-bold',
                  i === 0 && 'rounded-l-[8px]',
                  i === lastIndex && 'rounded-r-[8px]',
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((row) => (
            <tr
              key={row.planRef}
              className={cn(
                'border-b border-[#F1F1F1] last:border-0',
                row.daysLeft <= 0 && 'bg-destructive/5',
              )}
            >
              <td className='whitespace-nowrap px-4 py-4 font-medium text-navy-700'>
                {row.planRef}
              </td>
              <td className='min-w-[180px] px-4 py-4'>
                <button
                  type='button'
                  onClick={() =>
                    navigate(`/savings/customers/${row.customerId}`)
                  }
                  className='text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
                >
                  {row.customerName}
                </button>
              </td>
              {showProduct && (
                <td className='px-4 py-4 text-muted-foreground'>
                  {row.product}
                </td>
              )}
              <td className='whitespace-nowrap px-4 py-4'>{row.principal}</td>
              <td className='whitespace-nowrap px-4 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <span>{row.maturityDate}</span>
                  <span
                    className={cn(
                      'text-xs font-semibold',
                      row.daysLeft <= 0
                        ? 'text-destructive'
                        : row.daysLeft <= 7
                          ? 'text-amber-600'
                          : 'text-muted-foreground',
                    )}
                  >
                    {row.daysLeft <= 0
                      ? `${row.daysLeft}d (overdue)`
                      : `${row.daysLeft}d left`}
                  </span>
                </div>
              </td>
              <td className='px-4 py-4 text-muted-foreground'>
                {row.maturityAction}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <PlanStatusBadge status={row.status} />
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <button
                  type='button'
                  onClick={() => onView(row)}
                  className='text-sm font-medium text-navy-700 outline-none hover:text-navy-500 focus-visible:text-navy-500'
                >
                  View
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td
                colSpan={headers.length}
                className='px-4 py-12 text-center text-muted-foreground'
              >
                No exceptions found.
              </td>
            </tr>
          )}
        </tbody>
        {windowTotal && !exceptionsOnly && (
          <tfoot>
            <tr className='border-t-2 border-[#D2D2D2] bg-brand-50 font-bold'>
              <td colSpan={showProduct ? 3 : 2} className='px-4 py-4'>
                Window total · Next {windowTotal.windowDays} days
              </td>
              <td className='px-4 py-4'>{windowTotal.principalTotal}</td>
              <td colSpan={4} className='px-4 py-4 text-muted-foreground'>
                {windowTotal.accruedInterestTotal} accrued interest ·{' '}
                {windowTotal.plans} plans
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}
