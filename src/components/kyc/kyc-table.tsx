import { KycStatusText } from './kyc-status-text'
import { type KycRow } from './kyc.data'

interface KycTableProps {
  rows: KycRow[]
  onReview: (row: KycRow) => void
}

export function KycTable({ rows, onReview }: KycTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[760px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-5 py-4 font-bold'>Name</th>
            <th className='px-5 py-4 font-bold'>Submitted Date</th>
            <th className='px-5 py-4 font-bold'>KYC Tier</th>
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
              <td className='px-5 py-4 text-foreground'>{row.name}</td>
              <td className='px-5 py-4 text-foreground'>{row.submittedDate}</td>
              <td className='px-5 py-4 text-foreground'>{row.tier}</td>
              <td className='px-5 py-4'>
                <KycStatusText status={row.status} />
              </td>
              <td className='px-5 py-4'>
                <button
                  type='button'
                  onClick={() => onReview(row)}
                  className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                >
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
