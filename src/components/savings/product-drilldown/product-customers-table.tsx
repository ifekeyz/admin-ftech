import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import Eye2Icon from '@/assets/svgs/Eye2Icon'
import type { ProductCustomerRow } from '@/types/savings'
import { PlanStatusBadge } from '../maturities/plan-status-badge'

interface ProductCustomersTableProps {
  rows: ProductCustomerRow[]
  className?: string
}

export function ProductCustomersTable({
  rows,
  className,
}: ProductCustomersTableProps) {
  const navigate = useNavigate()

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table
        className='w-full border-collapse text-sm'
        style={{ minWidth: 1100 }}
      >
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {[
              'Customer',
              'Plan Ref',
              'Tenor',
              'Principal',
              'Current Balance',
              'Accrued Interest',
              'Start Date',
              'Maturity Date',
              'Days to Maturity',
              'Auto-rollover',
              'Status',
              'Action',
            ].map((h, i) => (
              <th
                key={h}
                className={`whitespace-nowrap px-4 py-4 font-bold ${i === 0 ? 'rounded-l-[8px]' : ''} ${i === 11 ? 'rounded-r-[8px]' : ''}`}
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
              <td className='px-4 py-4 font-medium'>{row.customerName}</td>
              <td className='whitespace-nowrap px-4 py-4 font-medium text-navy-700'>
                {row.planRef}
              </td>
              <td className='whitespace-nowrap px-4 py-4 text-muted-foreground'>
                {row.tenor}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>{row.principal}</td>
              <td className='whitespace-nowrap px-4 py-4 font-medium'>
                {row.currentBalance}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.accruedInterest}
              </td>
              <td className='whitespace-nowrap px-4 py-4 text-muted-foreground'>
                {row.startDate}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.maturityDate}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.daysToMaturity}d
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                {row.autoRollover ? 'Yes' : 'No'}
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
      </table>
    </div>
  )
}
