import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import { EmptyState, Pagination } from '@/components/common'
import {
  RefundsFilters,
  RefundsTable,
  RefundDetailDrawer,
  REFUNDS,
  REFUNDS_TOTAL,
  REFUNDS_PAGE_SIZE,
  type RefundFilterValues,
} from '@/components/refunds'
import type { Refund } from '@/types/refund'

export default function RefundsPage() {
  usePageHeader(
    'Refunds Queue',
    'Review and action refund requests across VAS, card, and transfer transactions',
  )

  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<RefundFilterValues | null>(null)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('refund')
  const drawerOpen = selectedId !== null
  const selected = selectedId
    ? (REFUNDS.find((r) => r.id === selectedId) ?? null)
    : null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('refund', id)
        else next.delete('refund')
        return next
      },
      { replace: true },
    )
  }

  const rows = useMemo(() => {
    if (!filters) return REFUNDS

    const term = filters.search.trim().toLowerCase()

    return REFUNDS.filter((row) => {
      if (term) {
        const haystack =
          `${row.id} ${row.userName} ${row.originalTxnRef}`.toLowerCase()
        if (!haystack.includes(term)) return false
      }
      if (filters.type !== 'all' && row.type !== filters.type) return false
      if (filters.status !== 'all' && row.status !== filters.status)
        return false
      return true
    })
  }, [filters])

  const hasActiveFilters = Boolean(
    filters &&
    (filters.search.trim() ||
      filters.type !== 'all' ||
      filters.status !== 'all' ||
      filters.startDate ||
      filters.endDate),
  )

  const totalPages = Math.ceil(REFUNDS_TOTAL / REFUNDS_PAGE_SIZE)
  const rangeStart = (page - 1) * REFUNDS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(REFUNDS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: Refund) => {
    setSelectedId(row.id)
  }

  const handleApply = (values: RefundFilterValues) => {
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
        <title>Refunds Queue · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <RefundsFilters onApply={handleApply} onReset={handleReset} />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            All Refunds
          </h2>

          {rows.length === 0 ? (
            <EmptyState
              title='No refunds found.'
              description={
                hasActiveFilters
                  ? 'No refunds match your filters. Try adjusting or resetting them.'
                  : 'There are no refund requests to display yet.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <RefundsTable rows={rows} onView={handleView} />
              <div className='mt-auto pt-6'>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${REFUNDS_TOTAL}`}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <RefundDetailDrawer
        refund={selected}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      />
    </>
  )
}
