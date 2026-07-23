import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable, type ResponsiveColumn } from '@/components/common'

interface RegistrationsTableProps<T extends { id: string }> {
  columns: ResponsiveColumn<T>[]
  rows: T[]
  onView: (row: T) => void
  minWidth?: number
  className?: string
}

export function RegistrationsTable<T extends { id: string }>({
  columns,
  rows,
  onView,
  minWidth = 1100,
  className,
}: RegistrationsTableProps<T>) {
  return (
    <ResponsiveTable
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={minWidth}
      className={className}
      actionClassName='w-[120px] whitespace-nowrap'
      renderActions={(row) => (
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
      )}
    />
  )
}
