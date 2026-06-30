import Eye2Icon from '@/assets/svgs/Eye2Icon'
import type { WithdrawalRequestRow } from '@/types/savings'
import { WithdrawalRequestTypeBadge } from './withdrawal-request-type-badge'
import { WithdrawalRequestStatusBadge } from './withdrawal-request-status-badge'

interface WithdrawalRequestsTableProps {
  rows: WithdrawalRequestRow[]
  onView: (row: WithdrawalRequestRow) => void
}

export function WithdrawalRequestsTable({
  rows,
  onView,
}: WithdrawalRequestsTableProps) {
  return (
    <div className='overflow-x-auto rounded-[12px] bg-card'>
      <table className='w-full border-collapse text-sm' style={{ minWidth: 1000 }}>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {[
              'Request ID',
              'Customer',
              'Plan',
              'Product',
              'Type',
              'Amount',
              'Penalty',
              'Net Payout',
              'Requested At',
              'SLA',
              'Maker',
              'Status',
              'Action',
            ].map((h, i) => (
              <th
                key={h}
                className={`px-4 py-4 font-bold ${i === 0 ? 'rounded-l-[8px]' : ''} ${i === 12 ? 'rounded-r-[8px]' : ''}`}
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
              <td className='px-4 py-4 font-medium text-navy-700'>
                {row.requestId}
              </td>
              <td className='px-4 py-4'>{row.customerName}</td>
              <td className='px-4 py-4 text-muted-foreground'>{row.planRef}</td>
              <td className='px-4 py-4 text-muted-foreground'>{row.product}</td>
              <td className='px-4 py-4'>
                <WithdrawalRequestTypeBadge type={row.type} />
              </td>
              <td className='px-4 py-4'>{row.amountRequested}</td>
              <td className='px-4 py-4 text-destructive'>
                {row.penalty ?? '—'}
              </td>
              <td className='px-4 py-4 font-medium'>{row.netPayout}</td>
              <td className='px-4 py-4 text-muted-foreground'>
                {row.requestedAt}
              </td>
              <td className='px-4 py-4'>{row.sla}</td>
              <td className='px-4 py-4 text-muted-foreground'>
                {row.maker ?? '—'}
              </td>
              <td className='px-4 py-4'>
                <WithdrawalRequestStatusBadge status={row.status} />
              </td>
              <td className='px-4 py-4'>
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
        </tbody>
      </table>
    </div>
  )
}
