import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { EmptyState, Pagination } from '@/components/common'
import {
  CardsFilters,
  CardsTable,
  CardDetailDrawer,
  CARDS,
  CARDS_TOTAL,
  CARDS_PAGE_SIZE,
  getCardDetail,
  type CardFilterValues,
} from '@/components/cards'
import type { CardDetail, CardRow } from '@/types/card'

export default function CardsPage() {
  usePageHeader('Card Management', 'View and manage every issued Naira and Dollar card')

  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState<CardFilterValues | null>(null)
  const [selected, setSelected] = useState<CardDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    if (!filters) return CARDS

    const term = filters.search.trim().toLowerCase()

    return CARDS.filter((row) => {
      if (term) {
        const haystack = `${row.maskedPan} ${row.cardholder}`.toLowerCase()
        if (!haystack.includes(term)) return false
      }
      if (filters.type !== 'all' && row.currency !== filters.type) return false
      if (filters.form !== 'all' && row.form !== filters.form) return false
      if (filters.status !== 'all' && row.status !== filters.status) return false
      if (filters.ownerType !== 'all' && row.ownerType !== filters.ownerType) return false
      return true
    })
  }, [filters])

  const hasActiveFilters = Boolean(
    filters &&
      (filters.search.trim() ||
        filters.type !== 'all' ||
        filters.form !== 'all' ||
        filters.status !== 'all' ||
        filters.ownerType !== 'all' ||
        filters.expiringSoon),
  )

  const totalPages = Math.ceil(CARDS_TOTAL / CARDS_PAGE_SIZE)
  const rangeStart = (page - 1) * CARDS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(CARDS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: CardRow) => {
    setSelected(getCardDetail(row))
    setDrawerOpen(true)
  }

  const handleApply = (values: CardFilterValues) => {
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
        <title>Card Management · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <CardsFilters onApply={handleApply} onReset={handleReset} />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>All Cards</h2>

          {rows.length === 0 ? (
            <EmptyState
              title='No cards found.'
              description={
                hasActiveFilters
                  ? 'No cards match your filters. Try adjusting or resetting them.'
                  : 'There are no issued cards to display yet.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <CardsTable rows={rows} onView={handleView} />
              <div className='mt-auto pt-6'>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${CARDS_TOTAL}`}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <CardDetailDrawer card={selected} open={drawerOpen} onOpenChange={setDrawerOpen} />
    </>
  )
}
