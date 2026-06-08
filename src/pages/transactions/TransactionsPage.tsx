import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination } from '@/components/common'
import {
  TransactionsFilters,
  TransactionsTable,
  ExportMenu,
  TransactionDetailDrawer,
  TRANSACTIONS,
  TRANSACTIONS_TOTAL,
  TRANSACTIONS_PAGE_SIZE,
  getTransactionDetail,
  type TxnFilterValues,
  type TransactionRow,
  type TransactionDetail,
} from '@/components/transactions'

export default function TransactionsPage() {
  usePageHeader('Transactions', 'Monitor and manage all system transactions')

  const [filters, setFilters] = useState<
    Pick<TxnFilterValues, 'search' | 'status' | 'channel'>
  >({ search: '', status: '', channel: '' })
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<TransactionDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = filters.search.trim().toLowerCase()
    return TRANSACTIONS.filter((txn) => {
      const matchesSearch =
        !term ||
        txn.user.toLowerCase().includes(term) ||
        txn.reference.toLowerCase().includes(term) ||
        txn.amount.toLowerCase().includes(term)
      const matchesStatus = !filters.status || txn.status === filters.status
      const matchesChannel = !filters.channel || txn.channel === filters.channel
      return matchesSearch && matchesStatus && matchesChannel
    })
  }, [filters])

  const totalPages = Math.ceil(TRANSACTIONS_TOTAL / TRANSACTIONS_PAGE_SIZE)
  const rangeStart = (page - 1) * TRANSACTIONS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(TRANSACTIONS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: TransactionRow) => {
    setSelected(getTransactionDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Transactions · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        <TransactionsFilters
          onApply={(values) =>
            setFilters({
              search: values.search,
              status: values.status,
              channel: values.channel,
            })
          }
          onReset={() => setFilters({ search: '', status: '', channel: '' })}
        />

        <div className='flex flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <h2 className='text-lg font-bold text-foreground sm:text-xl'>
              All Transactions
            </h2>
            <ExportMenu
              onExport={(format) => console.log('[txn-action]', 'export', format)}
            />
          </div>

          <TransactionsTable rows={rows} onView={handleView} />

          <Pagination
            page={page}
            totalPages={totalPages}
            rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${TRANSACTIONS_TOTAL}`}
            onPageChange={setPage}
          />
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
