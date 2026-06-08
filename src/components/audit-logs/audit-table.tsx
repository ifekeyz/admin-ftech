import { type AuditRow } from './audit-logs.data'

interface AuditTableProps {
  rows: AuditRow[]
  onView: (row: AuditRow) => void
}

export function AuditTable({ rows, onView }: AuditTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[760px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-5 py-4 font-bold'>Timestamp</th>
            <th className='px-5 py-4 font-bold'>User</th>
            <th className='px-5 py-4 font-bold'>Action</th>
            <th className='px-5 py-4 font-bold'>Module</th>
            <th className='rounded-r-[8px] px-5 py-4 font-bold'>Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              className='border-b border-[#F1F1F1] last:border-0'
            >
              <td className='px-5 py-4 text-foreground'>{row.timestamp}</td>
              <td className='px-5 py-4 text-foreground'>{row.user}</td>
              <td className='px-5 py-4 text-foreground'>{row.action}</td>
              <td className='px-5 py-4 text-foreground'>{row.module}</td>
              <td className='px-5 py-4'>
                <button
                  type='button'
                  onClick={() => onView(row)}
                  className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                >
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
