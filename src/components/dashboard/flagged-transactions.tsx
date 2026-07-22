import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useFraudLogs } from '@/hooks'
import { LoadingState, ErrorState, EmptyState } from '@/components/common'
import { FlaggedTransactionItem } from './flagged-transaction-item'
import { Panel } from './panel'

const RECENT_LIMIT = 5
const POLL_INTERVAL_MS = 15_000

export function FlaggedTransactions() {
  const { data, isLoading, isError, error, refetch } = useFraudLogs(
    { page: 1, limit: RECENT_LIMIT },
    { refetchInterval: POLL_INTERVAL_MS },
  )

  const items = data?.items ?? []

  return (
    <Panel
      title='Flagged Transactions'
      subtitle='Transactions flagged for review.'
      action={
        <Link
          to='/compliance'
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
        <LoadingState label='Loading flagged transactions…' />
      ) : items.length === 0 ? (
        <EmptyState
          title='No flagged transactions'
          description='Flagged transactions will appear here.'
        />
      ) : (
        <ul className='flex flex-col gap-2.5'>
          {items.map((item) => (
            <FlaggedTransactionItem key={item._id} item={item} />
          ))}
        </ul>
      )}
    </Panel>
  )
}
