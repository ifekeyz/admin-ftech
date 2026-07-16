import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader, useDebounce } from '@/hooks'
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
  SegmentedTabs,
} from '@/components/common'
import {
  FailedPendingFilters,
  TransactionsTable,
  TransactionDetailDrawer,
  mapTransactionToRow,
  mapTransactionToDetail,
  dateRangeForPreset,
  FAILED_PENDING_TABS,
  FAILED_PENDING_TAB_STATUS,
  type DateRangePreset,
  type FailedPendingTab,
} from '@/components/transactions'
import type { TransactionListParams } from '@/types/transaction'

const PAGE_SIZE = 100
const MIN_SEARCH_LENGTH = 3

export default function FailedPendingTransactionsPage() {
  usePageHeader(
    'Failed & Pending Transactions',
    'Review transactions that failed or are still awaiting completion'
  )

  const [tab, setTab] = useState<FailedPendingTab>('Failed')
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [range, setRange] = useState<DateRangePreset>('all')
  const [searchParams, setSearchParams] = useSearchParams()

  const handleTabChange = (next: FailedPendingTab) => {
    setTab(next)
    setSearch('')
    setRange('all')
    setPage(1)
  }

  const debouncedSearch = useDebounce(search.trim(), 400)
  const activeSearch =
    debouncedSearch.length === 0 || debouncedSearch.length >= MIN_SEARCH_LENGTH
      ? debouncedSearch
      : ''
  const searchPending = search.trim() !== debouncedSearch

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
      { replace: true }
    )
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleRangeChange = (value: DateRangePreset) => {
    setRange(value)
    setPage(1)
  }

  const handleReset = () => {
    setSearch('')
    setRange('all')
    setPage(1)
  }

  const queryParams = useMemo<TransactionListParams>(() => {
    const params: TransactionListParams = {
      page,
      limit: PAGE_SIZE,
      status: FAILED_PENDING_TAB_STATUS[tab],
    }

    if (activeSearch) {
      const asAmount = Number(activeSearch)
      if (!Number.isNaN(asAmount)) {
        params.amount = asAmount
      } else {
        params.search = activeSearch
      }
    }

    return { ...params, ...dateRangeForPreset(range) }
  }, [page, tab, activeSearch, range])

  const { data, isLoading, isFetching, isError, error, refetch } =
    useTransactions(queryParams)

  const hasActiveFilters = Boolean(activeSearch || range !== 'all')

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1
  const rangeStart = (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, data?.total ?? 0)

  const rows = useMemo(
    () => (data?.items ?? []).map(mapTransactionToRow),
    [data]
  )

  const txnQuery = useTransaction(selectedId)
  const detail = useMemo(
    () => (txnQuery.data ? mapTransactionToDetail(txnQuery.data) : null),
    [txnQuery.data]
  )

  const handleView = (row: { id: string }) => {
    setSelectedId(row.id)
  }

  return (
    <>
      <Helmet>
        <title>Failed & Pending Transactions · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <FailedPendingFilters
          search={search}
          onSearchChange={handleSearchChange}
          range={range}
          onRangeChange={handleRangeChange}
          onReset={handleReset}
          loading={searchPending || isFetching}
        />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <SegmentedTabs
            tabs={FAILED_PENDING_TABS}
            active={tab}
            onChange={handleTabChange}
          />

          {isLoading ? (
            <LoadingState label='Loading transactions…' />
          ) : isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : rows.length === 0 ? (
            <EmptyState
              title={`No ${tab.toLowerCase()} transactions found.`}
              description={
                hasActiveFilters
                  ? 'No transactions match your filters. Try adjusting or resetting them.'
                  : `There are no ${tab.toLowerCase()} transactions to display yet.`
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <TransactionsTable
                rows={rows}
                onView={handleView}
                className={cn(
                  'transition-opacity',
                  isFetching && 'pointer-events-none opacity-50'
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
