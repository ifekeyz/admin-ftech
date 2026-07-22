import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTransactions } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  ResponsiveTable,
  TruncateTooltip,
  type ResponsiveColumn,
} from '@/components/common'
import {
  TxnStatusText,
  mapTransactionToRow,
  type TransactionRow,
} from '@/components/transactions'
import { Panel } from './panel'

const RECENT_LIMIT = 5
const POLL_INTERVAL_MS = 15_000

const RECENT_TRANSACTION_COLUMNS: ResponsiveColumn<TransactionRow>[] = [
  {
    key: 'user',
    header: 'User',
    primary: true,
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.user} />,
  },
  {
    key: 'amount',
    header: 'Amount',
    headerClassName: 'whitespace-nowrap',
    cellClassName: 'whitespace-nowrap font-medium',
    render: (r) => r.amount,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <TxnStatusText status={r.status} />,
  },
  {
    key: 'date',
    header: 'Date',
    collapsible: true,
    headerClassName: 'whitespace-nowrap',
    cellClassName: 'whitespace-nowrap text-muted-foreground',
    render: (r) => r.relativeDate,
  },
]

export function RecentTransactions() {
  const navigate = useNavigate()
  const { data, isLoading, isError, error, refetch } = useTransactions(
    { page: 1, limit: RECENT_LIMIT },
    { refetchInterval: POLL_INTERVAL_MS },
  )

  const rows = useMemo(
    () => (data?.items ?? []).map(mapTransactionToRow),
    [data],
  )

  return (
    <Panel
      title='Recent Transactions'
      subtitle='Latest transactions across all users.'
      action={
        <Link
          to='/transactions'
          className='flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 outline-none transition-colors hover:text-brand-700 focus-visible:text-brand-700'
        >
          View all
          <ArrowRight className='size-4' />
        </Link>
      }
    >
      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <LoadingState label='Loading recent transactions…' />
      ) : rows.length === 0 ? (
        <EmptyState
          title='No transactions yet'
          description='Recent transactions will appear here.'
        />
      ) : (
        <ResponsiveTable
          columns={RECENT_TRANSACTION_COLUMNS}
          rows={rows}
          getRowKey={(r) => r.id}
          minWidth={420}
          cellPadding='px-4 py-3'
          headerClassName='font-normal'
          onRowClick={(row) => navigate(`/transactions?transaction=${row.id}`)}
        />
      )}
    </Panel>
  )
}
