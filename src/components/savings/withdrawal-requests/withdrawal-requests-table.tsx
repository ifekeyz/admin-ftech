import { useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import Eye2Icon from '@/assets/svgs/Eye2Icon'
import type { WithdrawalRequestRow } from '@/types/savings'
import { WithdrawalRequestTypeBadge } from './withdrawal-request-type-badge'
import { WithdrawalRequestStatusBadge } from './withdrawal-request-status-badge'

interface WithdrawalRequestsTableProps {
  rows: WithdrawalRequestRow[]
  onView: (row: WithdrawalRequestRow) => void
  className?: string
}

export function WithdrawalRequestsTable({
  rows,
  onView,
  className,
}: WithdrawalRequestsTableProps) {
  const navigate = useNavigate()

  const headers = [
    'Request ID',
    'Customer',
    'Type & Product',
    'Net Payout',
    'Requested At',
    'Processing Deadline',
    'Status',
    'Action',
  ]

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table className='w-full min-w-[900px] border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {headers.map((h, i) => (
              <th
                key={h}
                className={`whitespace-nowrap px-4 py-4 font-bold ${i === 0 ? 'rounded-l-[8px]' : ''} ${i === headers.length - 1 ? 'rounded-r-[8px]' : ''}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.requestId}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='whitespace-nowrap px-4 py-4 font-medium text-navy-700'>
                {row.requestId}
              </td>
              <td className='min-w-[180px] px-4 py-4'>
                <button
                  type='button'
                  onClick={() => navigate(`/savings/customers/${row.customerId}`)}
                  className='text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
                >
                  {row.customerName}
                </button>
              </td>
              <td className='min-w-[180px] px-4 py-4'>
                <div className='flex flex-col gap-0.5'>
                  <WithdrawalRequestTypeBadge type={row.type} />
                  <span className='text-xs text-muted-foreground'>
                    {row.product}
                  </span>
                </div>
              </td>
              <td className='whitespace-nowrap px-4 py-4 font-medium'>
                {row.netPayout}
              </td>
              <td className='whitespace-nowrap px-4 py-4 text-muted-foreground'>
                {row.requestedAt}
              </td>
              <td className='whitespace-nowrap px-4 py-4'>{row.sla}</td>
              <td className='whitespace-nowrap px-4 py-4'>
                <WithdrawalRequestStatusBadge status={row.status} />
              </td>
              <td className='whitespace-nowrap px-4 py-4'>
                <button
                  type='button'
                  onClick={() => onView(row)}
                  className='inline-flex items-center gap-1.5 text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                >
                  <span className='size-5 text-[#031E3C]'>
                    <Eye2Icon />
                  </span>
                  Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
