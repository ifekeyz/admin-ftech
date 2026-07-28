import { formatFullDate } from '@/lib/utils'
import { ResponsiveTable, type ResponsiveColumn } from '@/components/common'
import type { SentNotification } from '@/types/customer-notification'

const COLUMNS: ResponsiveColumn<SentNotification>[] = [
  {
    key: 'title',
    header: 'Notification',
    primary: true,
    cellClassName: 'truncate',
    render: (r) => (
      <div className='min-w-0'>
        <p className='truncate font-semibold text-foreground'>{r.title}</p>
        <p className='truncate text-xs text-muted-foreground'>{r.body}</p>
      </div>
    ),
  },
  {
    key: 'audience',
    header: 'Audience',
    collapsible: true,
    render: (r) => (
      <span className='inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground capitalize'>
        {r.audience === 'all' ? 'All Customers' : 'Selected Customers'}
      </span>
    ),
  },
  {
    key: 'recipientCount',
    header: 'Recipients',
    cellClassName: 'font-semibold whitespace-nowrap',
    render: (r) => r.recipientCount.toLocaleString(),
  },
  {
    key: 'sentAt',
    header: 'Sent',
    collapsible: true,
    cellClassName: 'whitespace-nowrap text-muted-foreground',
    render: (r) => formatFullDate(r.sentAt),
  },
]

interface SentNotificationsTableProps {
  rows: SentNotification[]
  onRowClick: (row: SentNotification) => void
}

export function SentNotificationsTable({
  rows,
  onRowClick,
}: SentNotificationsTableProps) {
  return (
    <ResponsiveTable
      columns={COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={720}
      onRowClick={onRowClick}
    />
  )
}
