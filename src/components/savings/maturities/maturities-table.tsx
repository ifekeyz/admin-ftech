import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { MaturityRow, MaturityWindowTotal } from '@/types/savings'
import { PlanStatusBadge } from './plan-status-badge'

interface MaturitiesTableProps {
  rows: MaturityRow[]
  windowTotal: MaturityWindowTotal
  exceptionsOnly: boolean
  className?: string
}

export function MaturitiesTable({
  rows,
  windowTotal,
  exceptionsOnly,
  className,
}: MaturitiesTableProps) {
  const navigate = useNavigate()

  const filtered = exceptionsOnly
    ? rows.filter((r) => r.daysLeft <= 0 && r.status !== 'completed')
    : rows

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table
        className='w-full border-collapse text-sm'
        style={{ minWidth: 1100 }}
      >
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {[
              'Plan Ref',
              'Customer',
              'Product',
              'Principal',
              'Accrued Interest',
              'Maturity / Next W/D',
              'Days Left',
              'Maturity Action',
              'Auto-rollover',
              'Status',
              'Action',
            ].map((h, i) => (
              <th
                key={h}
                className={cn(
                  'whitespace-nowrap px-4 py-4 font-bold',
                  i === 0 && 'rounded-l-[8px]',
                  i === 10 && 'rounded-r-[8px]',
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
              <td className='px-4 py-4'>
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
              <td className='px-4 py-4 text-muted-foreground'>{row.product}</td>
              <td className='whitespace-nowrap px-4 py-4'>{row.principal}</td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.accruedInterest}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.maturityDate}
              </td>
              <td
                className={cn(
                  'whitespace-nowrap px-4 py-4 font-semibold',
                  row.daysLeft <= 0
                    ? 'text-destructive'
                    : row.daysLeft <= 7
                      ? 'text-amber-600'
                      : 'text-foreground',
                )}
              >
                {row.daysLeft <= 0
                  ? `${row.daysLeft}d (overdue)`
                  : `${row.daysLeft}d`}
              </td>
              <td className='px-4 py-4 text-muted-foreground'>
                {row.maturityAction}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.autoRollover === null
                  ? 'n/a'
                  : row.autoRollover
                    ? 'Yes'
                    : 'No'}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <PlanStatusBadge status={row.status} />
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <button
                  type='button'
                  onClick={() =>
                    navigate(`/savings/customers/${row.customerId}`)
                  }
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
                colSpan={11}
                className='px-4 py-12 text-center text-muted-foreground'
              >
                No exceptions found.
              </td>
            </tr>
          )}
        </tbody>
        {!exceptionsOnly && (
          <tfoot>
            <tr className='border-t-2 border-[#D2D2D2] bg-brand-50 font-bold'>
              <td colSpan={3} className='px-4 py-4'>
                Window total · Next {windowTotal.windowDays} days
              </td>
              <td className='px-4 py-4'>{windowTotal.principalTotal}</td>
              <td className='px-4 py-4'>{windowTotal.accruedInterestTotal}</td>
              <td colSpan={6} className='px-4 py-4 text-muted-foreground'>
                {windowTotal.plans} plans
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  )
}
