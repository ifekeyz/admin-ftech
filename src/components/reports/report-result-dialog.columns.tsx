import { cn } from '@/lib/utils'
import { type ResponsiveColumn } from '@/components/common'
import { type ReportResultRow, type ResultStatus } from './reports.data'

const STATUS_COLOR: Record<ResultStatus, string> = {
  Successful: 'text-[#2F9E44]',
  Pending: 'text-[#E08A3C]',
  Failed: 'text-[#E03131]',
}

export const REPORT_RESULT_COLUMNS: ResponsiveColumn<ReportResultRow>[] = [
  { key: 'date', header: 'Date', collapsible: true, render: (r) => r.date },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'amount', header: 'Amount', render: (r) => r.amount },
  {
    key: 'status',
    header: 'Status',
    render: (r) => (
      <span className={cn('font-medium', STATUS_COLOR[r.status])}>
        {r.status}
      </span>
    ),
  },
]
