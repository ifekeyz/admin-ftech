import {
  EmptyState,
  ResponsiveTable,
  type ResponsiveColumn,
} from '@/components/common'
import type { Director } from '@/types/business'

const COLUMNS: ResponsiveColumn<Director>[] = [
  { key: 'name', header: 'Director', primary: true, render: (d) => d.name },
  { key: 'role', header: 'Role', render: (d) => d.role },
  {
    key: 'idNumbers',
    header: 'BVN / NIN',
    collapsible: true,
    render: (d) =>
      d.bvn || d.nin ? (
        <div className='flex flex-col gap-0.5'>
          {d.bvn && (
            <span>
              <span className='text-muted-foreground'>BVN:</span> {d.bvn}
            </span>
          )}
          {d.nin && (
            <span>
              <span className='text-muted-foreground'>NIN:</span> {d.nin}
            </span>
          )}
        </div>
      ) : (
        '—'
      ),
  },
  {
    key: 'shareholding',
    header: 'Shareholding',
    render: (d) => d.shareholding,
  },
  {
    key: 'isPep',
    header: 'PEP',
    render: (d) => (d.isPep ? 'Yes' : 'No'),
  },
  {
    key: 'verification',
    header: 'ID / verification',
    collapsible: true,
    render: (d) => d.verification,
  },
]

interface BusinessDirectorsTableProps {
  directors: Director[]
}

export function BusinessDirectorsTable({
  directors,
}: BusinessDirectorsTableProps) {
  if (directors.length === 0) {
    return (
      <EmptyState
        title='No directors on record.'
        description='Director details will appear here once submitted.'
      />
    )
  }

  return (
    <ResponsiveTable
      columns={COLUMNS}
      rows={directors}
      getRowKey={(d) => d.name}
      minWidth={760}
    />
  )
}
