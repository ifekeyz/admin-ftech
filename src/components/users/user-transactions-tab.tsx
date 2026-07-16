import { useMemo, useState } from 'react'
import { useTransactions, useTransaction } from '@/hooks'
import { cn } from '@/lib/utils'
import {
  Pagination,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/common'
import {
  TransactionsTable,
  TransactionDetailDrawer,
  mapTransactionToRow,
  mapTransactionToDetail,
  USER_SCOPED_TRANSACTION_COLUMNS,
} from '@/components/transactions'

const PAGE_SIZE = 10

interface UserTransactionsTabProps {
  email: string
}

export function UserTransactionsTab({ email }: UserTransactionsTabProps) {
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useTransactions({ page, limit: PAGE_SIZE, search: email })

  const rows = useMemo(
    () => (data?.items ?? []).map(mapTransactionToRow),
    [data]
  )
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + rows.length

  const txnQuery = useTransaction(selectedId)
  const detail = useMemo(
    () => (txnQuery.data ? mapTransactionToDetail(txnQuery.data) : null),
    [txnQuery.data]
  )

  const handleView = (row: { id: string }) => setSelectedId(row.id)

  return (
    <>
      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <LoadingState label='Loading transactions…' />
      ) : rows.length === 0 ? (
        <EmptyState
          title='No transactions found.'
          description='This user has no transactions yet.'
        />
      ) : (
        <div className='flex flex-1 flex-col'>
          <TransactionsTable
            rows={rows}
            onView={handleView}
            columns={USER_SCOPED_TRANSACTION_COLUMNS}
            className={cn(
              'transition-opacity',
              isFetching && 'pointer-events-none opacity-50'
            )}
          />
          <div className='mt-auto pt-6'>
            <Pagination
              page={page}
              totalPages={totalPages}
              rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
              onPageChange={setPage}
            />
          </div>
        </div>
      )}

      <TransactionDetailDrawer
        transaction={detail}
        open={selectedId !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
        isLoading={txnQuery.isLoading}
        isError={txnQuery.isError}
        error={txnQuery.error}
        onRetry={() => txnQuery.refetch()}
      />
    </>
  )
}
