import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/common'
import {
  TransactionsTable,
  TransactionDetailDrawer,
  mapTransactionToRow,
  mapTransactionToDetail,
} from '@/components/transactions'
import type { Transaction } from '@/types/transaction'

interface BusinessTransactionsTabProps {
  transactions: Transaction[]
}

export function BusinessTransactionsTab({ transactions }: BusinessTransactionsTabProps) {
  const [selected, setSelected] = useState<Transaction | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => transactions.map(mapTransactionToRow), [transactions])
  const detail = useMemo(
    () => (selected ? mapTransactionToDetail(selected) : null),
    [selected],
  )

  const handleView = (row: { id: string }) => {
    const transaction = transactions.find((t) => t.transactionId === row.id) ?? null
    setSelected(transaction)
    setDrawerOpen(true)
  }

  return (
    <>
      {rows.length === 0 ? (
        <EmptyState
          title='No transactions found.'
          description='This business has no transactions yet.'
        />
      ) : (
        <TransactionsTable rows={rows} onView={handleView} />
      )}

      <TransactionDetailDrawer
        transaction={detail}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
