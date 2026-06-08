import { cn } from '@/lib/utils'
import { type LoanRow, type LoanStatus } from './dashboard.data'

const STATUS_COLOR: Record<LoanStatus, string> = {
  'At Risk': 'text-[#D64550]',
  Overdue: 'text-[#E08A3C]',
}

interface LoanTableProps {
  rows: LoanRow[]
}

export function LoanTable({ rows }: LoanTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[480px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-4 py-3 font-normal'>Loan ID</th>
            <th className='px-4 py-3 font-normal'>User</th>
            <th className='px-4 py-3 font-normal'>Amount</th>
            <th className='px-4 py-3 font-normal'>Due Date</th>
            <th className='rounded-r-[8px] px-4 py-3 font-normal'>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-4 py-3.5 text-muted-foreground'>
                {row.loanId}
              </td>
              <td className='px-4 py-3.5 text-foreground'>{row.user}</td>
              <td className='px-4 py-3.5 text-foreground'>{row.amount}</td>
              <td className='px-4 py-3.5 text-muted-foreground'>
                {row.dueDate}
              </td>
              <td
                className={cn(
                  'px-4 py-3.5 font-semibold',
                  STATUS_COLOR[row.status]
                )}
              >
                {row.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
