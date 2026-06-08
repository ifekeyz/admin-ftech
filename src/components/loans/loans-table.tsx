import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { LoanStatusText } from './loan-status-text'
import { type LoanRow } from './loans.data'

interface LoansTableProps {
  rows: LoanRow[]
  onView: (row: LoanRow) => void
}

export function LoansTable({ rows, onView }: LoansTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[860px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-5 py-4 font-bold'>Loan ID</th>
            <th className='px-5 py-4 font-bold'>User</th>
            <th className='px-5 py-4 font-bold'>Amount</th>
            <th className='px-5 py-4 font-bold'>Tenor</th>
            <th className='px-5 py-4 font-bold'>Status</th>
            <th className='px-5 py-4 font-bold'>Date</th>
            <th className='rounded-r-[8px] px-5 py-4 font-bold'>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-5 py-4 text-foreground'>{row.loanId}</td>
              <td className='px-5 py-4 text-foreground'>{row.user}</td>
              <td className='px-5 py-4 text-foreground'>{row.amount}</td>
              <td className='px-5 py-4 text-foreground'>{row.tenor}</td>
              <td className='px-5 py-4'>
                <LoanStatusText status={row.status} />
              </td>
              <td className='px-5 py-4 text-foreground'>{row.date}</td>
              <td className='px-5 py-4'>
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
