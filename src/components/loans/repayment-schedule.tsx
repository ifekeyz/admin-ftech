import { cn } from '@/lib/utils'
import { type RepaymentStatus, type LoanRepayment } from './loans.data'

const STATUS_COLOR: Record<RepaymentStatus, string> = {
  Pending: 'text-[#E08A3C]',
  Paid: 'text-[#2F9E44]',
  Overdue: 'text-[#E03131]',
}

interface RepaymentScheduleProps {
  repayments: LoanRepayment[]
}

export function RepaymentSchedule({ repayments }: RepaymentScheduleProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-4 py-2.5 font-semibold'>Install...</th>
            <th className='px-4 py-2.5 font-semibold'>Due Date</th>
            <th className='px-4 py-2.5 font-semibold'>Amount</th>
            <th className='rounded-r-[8px] px-4 py-2.5 font-semibold'>Status</th>
          </tr>
        </thead>
        <tbody>
          {repayments.map((r) => (
            <tr key={r.id} className='border-b border-[#F1F1F1] last:border-0'>
              <td className='px-4 py-3 text-foreground'>{r.installment}</td>
              <td className='px-4 py-3 text-foreground'>{r.dueDate}</td>
              <td className='px-4 py-3 text-foreground'>{r.amount}</td>
              <td className={cn('px-4 py-3 font-medium', STATUS_COLOR[r.status])}>
                {r.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
