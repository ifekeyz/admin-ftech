import { cn } from '@/lib/utils'
import { type TransactionStatus, type UserTransaction } from './users.data'

const STATUS_COLOR: Record<TransactionStatus, string> = {
  Successful: 'text-[#2F9E44]',
  Failed: 'text-[#E03131]',
  Pending: 'text-[#E08A3C]',
}

interface TransactionHistoryProps {
  transactions: UserTransaction[]
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-4 py-2.5 font-semibold'>Date</th>
            <th className='px-4 py-2.5 font-semibold'>Type</th>
            <th className='px-4 py-2.5 font-semibold'>Amount</th>
            <th className='rounded-r-[8px] px-4 py-2.5 font-semibold'>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr
              key={tx.id}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-4 py-3 text-foreground'>{tx.date}</td>
              <td className='px-4 py-3 text-foreground'>{tx.type}</td>
              <td className='px-4 py-3 text-foreground'>{tx.amount}</td>
              <td className={cn('px-4 py-3 font-semibold', STATUS_COLOR[tx.status])}>
                {tx.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
