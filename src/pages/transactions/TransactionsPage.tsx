import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { format } from 'date-fns'
import { usePageHeader } from '@/hooks'
import { cn } from '@/lib/utils'
import {
  useTransactions,
  useTransaction,
} from '@/hooks/queries/use-transactions'
import {
  Pagination,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/common'
import {
  TransactionsFilters,
  TransactionsTable,
  ExportMenu,
  TransactionDetailDrawer,
  mapTransactionToRow,
  mapTransactionToDetail,
  type TxnFilterValues,
} from '@/components/transactions'
import type { TransactionListParams } from '@/types/transaction'

const PAGE_SIZE = 100

export default function TransactionsPage() {
  usePageHeader('Transactions', 'Monitor and manage all system transactions')

  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<TxnFilterValues | null>(null)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('transaction')
  const drawerOpen = selectedId !== null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('transaction', id)
        else next.delete('transaction')
        return next
      },
      { replace: true },
    )
  }

  const queryParams = useMemo<TransactionListParams>(() => {
    const params: TransactionListParams = { page, limit: PAGE_SIZE }
    if (!filters) return params

    const query = filters.search.trim()
    if (query) {
      const asAmount = Number(query)
      if (!Number.isNaN(asAmount)) {
        params.amount = asAmount
      } else {
        params.search = query
      }
    }

    if (filters.status && filters.status !== 'all')
      params.status = filters.status
    if (filters.channel && filters.channel !== 'all')
      params.transactionType = filters.channel
    if (filters.startDate)
      params.startDate = format(filters.startDate, 'yyyy-MM-dd')
    if (filters.endDate) params.endDate = format(filters.endDate, 'yyyy-MM-dd')
    return params
  }, [page, filters])

  const { data, isLoading, isFetching, isError, error, refetch } =
    useTransactions(queryParams)

  const hasActiveFilters = Boolean(
    filters &&
    (filters.search.trim() ||
      (filters.status && filters.status !== 'all') ||
      (filters.channel && filters.channel !== 'all') ||
      filters.startDate ||
      filters.endDate),
  )

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1
  const rangeStart = (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, data?.total ?? 0)

  const rows = useMemo(
    () => (data?.items ?? []).map(mapTransactionToRow),
    [data],
  )

  const txnQuery = useTransaction(selectedId)
  const detail = useMemo(
    () => (txnQuery.data ? mapTransactionToDetail(txnQuery.data) : null),
    [txnQuery.data],
  )

  const handleView = (row: { id: string }) => {
    setSelectedId(row.id)
  }

  const handleApply = (values: TxnFilterValues) => {
    setFilters(values)
    setPage(1)
  }

  const handleReset = () => {
    setFilters(null)
    setPage(1)
  }

  return (
    <>
      <Helmet>
        <title>Transactions · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <TransactionsFilters
          onApply={handleApply}
          onReset={handleReset}
          isApplying={isFetching}
        />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <h2 className='text-lg font-bold text-foreground sm:text-xl'>
              All Transactions
            </h2>
            <ExportMenu
              onExport={(exportFormat) =>
                console.log('[txn-action]', 'export', exportFormat)
              }
            />
          </div>

          {isLoading ? (
            <LoadingState label='Loading transactions…' />
          ) : isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : rows.length === 0 ? (
            <EmptyState
              title='No transactions found.'
              description={
                hasActiveFilters
                  ? 'No transactions match your filters. Try adjusting or resetting them.'
                  : 'There are no transactions to display yet.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <TransactionsTable
                rows={rows}
                onView={handleView}
                className={cn(
                  'transition-opacity',
                  isFetching && 'pointer-events-none opacity-50',
                )}
              />
              <div className='mt-auto pt-6'>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${data?.total ?? 0}`}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <TransactionDetailDrawer
        transaction={detail}
        open={drawerOpen}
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
