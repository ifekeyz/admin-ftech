import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { useTransactions } from '@/hooks/queries/use-transactions'
import { Pagination, LoadingState, ErrorState, EmptyState } from '@/components/common'
import {
  TransactionsFilters,
  TransactionsTable,
  ExportMenu,
  TransactionDetailDrawer,
  mapTransactionToRow,
  mapTransactionToDetail,
  type TransactionDetail,
} from '@/components/transactions'
import type { Transaction } from '@/types/transaction'

const PAGE_SIZE = 10

export default function TransactionsPage() {
  usePageHeader('Transactions', 'Monitor and manage all system transactions')

  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<TransactionDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data, isLoading, isError, error, refetch } = useTransactions({
    page,
    limit: PAGE_SIZE,
  })

  const transactions = useMemo<Transaction[]>(() => data?.items ?? [], [data])
  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1
  const rangeStart = (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, data?.total ?? 0)

  const rows = useMemo(() => transactions.map(mapTransactionToRow), [transactions])

  const txnMap = useMemo(
    () => new Map(transactions.map((t) => [t.transactionId, t])),
    [transactions],
  )

  const handleView = (row: { id: string }) => {
    const raw = txnMap.get(row.id)
    if (raw) {
      setSelected(mapTransactionToDetail(raw))
      setDrawerOpen(true)
    }
  }

  return (
    <>
      <Helmet>
        <title>Transactions · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <TransactionsFilters
          onApply={() => setPage(1)}
          onReset={() => setPage(1)}
        />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <h2 className='text-lg font-bold text-foreground sm:text-xl'>
              All Transactions
            </h2>
            <ExportMenu
              onExport={(format) => console.log('[txn-action]', 'export', format)}
            />
          </div>

          {isLoading ? (
            <LoadingState />
          ) : isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : rows.length === 0 ? (
            <EmptyState title='No transactions found.' />
          ) : (
            <div className='flex flex-1 flex-col'>
              <TransactionsTable rows={rows} onView={handleView} />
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
        transaction={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
