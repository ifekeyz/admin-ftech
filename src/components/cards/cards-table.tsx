import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { CARD_COLUMNS } from './cards-table.columns'
import { type CardRow } from '@/types/card'

interface CardsTableProps {
  rows: CardRow[]
  onView: (row: CardRow) => void
  className?: string
}

export function CardsTable({ rows, onView, className }: CardsTableProps) {
  return (
    <ResponsiveTable
      className={className}
      columns={CARD_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={960}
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
