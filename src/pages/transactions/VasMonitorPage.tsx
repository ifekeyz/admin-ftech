import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader, useVasTransactions } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
} from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { TransactionDetailDrawer } from '@/components/transactions'
import {
  VasBreakdownSummary,
  VasStreamTable,
  VAS_STATUS_LABEL,
  VAS_STATUS_OPTIONS,
  mapVasTransactionToRow,
  mapVasTransactionToTransactionDetail,
  type VasTransactionRow,
} from '@/components/vas'
import type { VasTransactionItem, VasTransactionStatus } from '@/types/vas'

const PAGE_SIZE = 20

export default function VasMonitorPage() {
  usePageHeader(
    'Value-Added Services',
    'Monitor airtime, data, cable and electricity transactions'
  )

  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<VasTransactionStatus | 'all'>('all')
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedTxnId = searchParams.get('txn')
  const drawerOpen = selectedTxnId !== null

  const setSelectedTxnId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('txn', id)
        else next.delete('txn')
        return next
      },
      { replace: true }
    )
  }

  const { data, isLoading, isFetching, isError, error, refetch } =
    useVasTransactions({
      page,
      limit: PAGE_SIZE,
      status: status === 'all' ? undefined : status,
    })

  const items = useMemo<VasTransactionItem[]>(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + items.length

  const rows = useMemo(() => items.map(mapVasTransactionToRow), [items])

  const selected = useMemo(() => {
    const raw = selectedTxnId
      ? items.find((i) => i.transactionObjectId === selectedTxnId)
      : undefined
    return raw ? mapVasTransactionToTransactionDetail(raw) : null
  }, [selectedTxnId, items])

  const handleReview = (row: VasTransactionRow) => {
    setSelectedTxnId(row.id)
  }

  const handleStatusChange = (value: VasTransactionStatus | 'all') => {
    setStatus(value)
    setPage(1)
  }

  return (
    <>
      <Helmet>
        <title>Value-Added Services · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        {data && <VasBreakdownSummary breakdown={data.breakdown} />}

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <h2 className='text-lg font-bold text-foreground sm:text-xl'>
              VAS Transaction Stream
            </h2>
            <Select
              value={status}
              onValueChange={(v) =>
                handleStatusChange((v ?? 'all') as VasTransactionStatus | 'all')
              }
            >
              <SelectTrigger
                aria-label='Filter by status'
                className='h-11! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm sm:w-[200px]'
              >
                <SelectValue placeholder='All Statuses'>
                  {(value: string | null) =>
                    value && value !== 'all'
                      ? VAS_STATUS_LABEL[value as VasTransactionStatus]
                      : 'All Statuses'
                  }
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Statuses</SelectItem>
                {VAS_STATUS_OPTIONS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {VAS_STATUS_LABEL[s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : isLoading ? (
            <LoadingState label='Loading VAS transactions…' />
          ) : rows.length === 0 ? (
            <EmptyState
              title='No transactions found'
              description={
                status !== 'all'
                  ? 'No transactions match this status filter.'
                  : 'There are no VAS transactions to display yet.'
              }
            />
          ) : (
            <div
              className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}
            >
              <VasStreamTable rows={rows} onReview={handleReview} />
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
        </div>
      </div>

      <TransactionDetailDrawer
        transaction={selected}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedTxnId(null)
        }}
      />
    </>
  )
}
