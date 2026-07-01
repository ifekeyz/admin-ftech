import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { cn, formatNaira } from '@/lib/utils'
import type { CustomerPlanRow } from '@/types/savings'
import { PlanStatusBadge } from '../maturities/plan-status-badge'

interface CustomerPlansTableProps {
  rows: CustomerPlanRow[]
  onViewLedger: (row: CustomerPlanRow) => void
}

export function CustomerPlansTable({ rows, onViewLedger }: CustomerPlansTableProps) {
  const totalBalance = rows
    .filter((r) => r.balance !== '—' && r.productId !== 'dasa-auto')
    .reduce((sum, r) => {
      const num = parseFloat(r.balance.replace(/[₦,]/g, ''))
      return isNaN(num) ? sum : sum + num
    }, 0)

  return (
    <div className='overflow-x-auto rounded-[12px] bg-card'>
      <table className='w-full border-collapse text-sm' style={{ minWidth: 780 }}>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {[
              'Plan Ref',
              'Product',
              'Type',
              'Balance',
              'Next Date',
              'Status',
              'Action',
            ].map((h, i) => (
              <th
                key={h}
                className={cn(
                  'whitespace-nowrap px-4 py-4 font-bold',
                  i === 0 && 'rounded-l-[8px]',
                  i === 6 && 'rounded-r-[8px]',
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.planRef}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='whitespace-nowrap px-4 py-4 font-medium text-navy-700'>
                {row.planRef}
              </td>
              <td className='px-4 py-4'>{row.product}</td>
              <td className='px-4 py-4 capitalize text-muted-foreground'>
                {row.type}
              </td>
              <td className='whitespace-nowrap px-4 py-4 font-medium'>
                {row.balance}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.type === 'automation' ? (
                  <div className='flex flex-col gap-0.5'>
                    <span>Next debit: {row.maturityOrNextWithdrawal}</span>
                    {row.automation && (
                      <span className='text-xs text-muted-foreground'>
                        {row.automation}
                      </span>
                    )}
                  </div>
                ) : row.maturityOrNextWithdrawal === null ? (
                  <span className='text-muted-foreground'>— (anytime)</span>
                ) : (
                  <div className='flex flex-col gap-0.5'>
                    <span>{row.maturityOrNextWithdrawal}</span>
                    {row.daysLeft !== null && (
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
                    )}
                  </div>
                )}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <PlanStatusBadge status={row.status} />
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <button
                  type='button'
                  onClick={() => onViewLedger(row)}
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
        </tbody>
        <tfoot>
          <tr className='border-t-2 border-[#D2D2D2] bg-brand-50 font-bold'>
            <td colSpan={3} className='px-4 py-4'>
              Totals
            </td>
            <td className='px-4 py-4'>{formatNaira(totalBalance)}</td>
            <td colSpan={3} className='px-4 py-4' />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
