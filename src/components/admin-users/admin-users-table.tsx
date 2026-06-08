import { AdminStatusText } from './admin-status-text'
import { type AdminRow } from './admin-users.data'

interface AdminUsersTableProps {
  rows: AdminRow[]
  onView: (row: AdminRow) => void
}

export function AdminUsersTable({ rows, onView }: AdminUsersTableProps) {
  return (
    <div className='overflow-x-auto'>
      <table className='w-full min-w-[760px] border-collapse text-sm sm:text-base'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            <th className='rounded-l-[8px] px-5 py-4 font-bold'>Name</th>
            <th className='px-5 py-4 font-bold'>Email</th>
            <th className='px-5 py-4 font-bold'>Role</th>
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
              <td className='px-5 py-4 text-muted-foreground'>{row.email}</td>
              <td className='px-5 py-4 text-foreground'>{row.role}</td>
              <td className='px-5 py-4'>
                <AdminStatusText status={row.status} />
              </td>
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
