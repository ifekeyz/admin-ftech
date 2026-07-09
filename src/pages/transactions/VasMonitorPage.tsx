import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import { EmptyState, Pagination } from '@/components/common'
import {
  VasFilters,
  VasStreamTable,
  FraudRulesDrawer,
  FraudActionDrawer,
  VAS_STREAM,
  VAS_TOTAL,
  VAS_PAGE_SIZE,
  FRAUD_RULES,
  type VasFilterValues,
} from '@/components/vas'
import type { FraudRule, VasTransaction } from '@/types/vas'

export default function VasMonitorPage() {
  usePageHeader(
    'Value-Added Services',
    'Monitor VAS transactions and manage fraud rules',
  )

  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<VasFilterValues | null>(null)
  const [rules, setRules] = useState<FraudRule[]>(FRAUD_RULES)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedTxnId = searchParams.get('txn')
  const drawerOpen = selectedTxnId !== null
  const selected = selectedTxnId
    ? (VAS_STREAM.find((t) => t.id === selectedTxnId) ?? null)
    : null

  const rulesDrawerOpen = searchParams.get('rules') === 'open'

  const setSelectedTxnId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('txn', id)
        else next.delete('txn')
        return next
      },
      { replace: true },
    )
  }

  const setRulesDrawerOpen = (open: boolean) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (open) next.set('rules', 'open')
        else next.delete('rules')
        return next
      },
      { replace: true },
    )
  }

  const rows = useMemo(() => {
    if (!filters) return VAS_STREAM

    const term = filters.search.trim().toLowerCase()

    return VAS_STREAM.filter((row) => {
      if (term) {
        const haystack = `${row.id} ${row.userName} ${row.biller}`.toLowerCase()
        if (!haystack.includes(term)) return false
      }
      if (filters.service !== 'all' && row.service !== filters.service)
        return false
      if (filters.status !== 'all' && row.status !== filters.status)
        return false
      if (filters.flaggedOnly && !row.flag) return false
      return true
    })
  }, [filters])

  const hasActiveFilters = Boolean(
    filters &&
    (filters.search.trim() ||
      filters.service !== 'all' ||
      filters.status !== 'all' ||
      filters.flaggedOnly),
  )

  const totalPages = Math.ceil(VAS_TOTAL / VAS_PAGE_SIZE)
  const rangeStart = (page - 1) * VAS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(VAS_PAGE_SIZE, rows.length) - 1

  const handleReview = (row: VasTransaction) => {
    setSelectedTxnId(row.id)
  }

  const handleApply = (values: VasFilterValues) => {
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
        <title>Value-Added Services · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <VasFilters onApply={handleApply} onReset={handleReset} />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex items-center justify-between gap-4'>
            <h2 className='text-lg font-bold text-foreground sm:text-xl'>
              VAS Transaction Stream
            </h2>
            <button
              type='button'
              onClick={() => setRulesDrawerOpen(true)}
              className='shrink-0 rounded-full border border-navy-700 px-5 py-2.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-navy-700/5 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Fraud Rule Configuration
            </button>
          </div>

          {rows.length === 0 ? (
            <EmptyState
              title='No transactions found.'
              description={
                hasActiveFilters
                  ? 'No transactions match your filters. Try adjusting or resetting them.'
                  : 'There are no VAS transactions to display yet.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <VasStreamTable rows={rows} onReview={handleReview} />
              <div className='mt-auto pt-6'>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${VAS_TOTAL}`}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <FraudActionDrawer
        txn={selected}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedTxnId(null)
        }}
      />

      <FraudRulesDrawer
        rules={rules}
        onChange={setRules}
        open={rulesDrawerOpen}
        onOpenChange={(open) => {
          if (!open) setRulesDrawerOpen(false)
        }}
      />
    </>
  )
}
