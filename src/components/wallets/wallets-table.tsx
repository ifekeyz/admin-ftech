import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { WalletStatusText } from './wallet-status-text'
import { type WalletRow } from './wallets.data'

interface WalletsTableProps {
  rows: WalletRow[]
  onView: (row: WalletRow) => void
}

export function WalletsTable({ rows, onView }: WalletsTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[760px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-5 py-4 font-bold'>User ID</th>
            <th className='px-5 py-4 font-bold'>Name</th>
            <th className='px-5 py-4 font-bold'>Available</th>
            <th className='px-5 py-4 font-bold'>Ledger</th>
            <th className='px-5 py-4 font-bold'>Status</th>
            <th className='rounded-r-[8px] px-5 py-4 font-bold'>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-5 py-4 text-foreground'>{row.userId}</td>
              <td className='px-5 py-4 text-foreground'>{row.name}</td>
              <td className='px-5 py-4 text-foreground'>{row.available}</td>
              <td className='px-5 py-4 text-foreground'>{row.ledger}</td>
              <td className='px-5 py-4'>
                <WalletStatusText status={row.status} />
              </td>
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
