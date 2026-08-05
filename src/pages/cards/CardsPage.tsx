import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader, useCards, useDebounce } from '@/hooks'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  Pagination,
} from '@/components/common'
import {
  CardsSearch,
  CardsTable,
  CardDetailDrawer,
  mapCardToRow,
} from '@/components/cards'
import type { CardCurrency, CardRow } from '@/types/card'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 20

export default function CardsPage() {
  usePageHeader(
    'Card Management',
    'View and manage every issued Naira and Dollar card',
  )

  const [last4, setLast4] = useState('')
  const [currency, setCurrency] = useState<CardCurrency | 'all'>('all')
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('card')
  const drawerOpen = selectedId !== null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('card', id)
        else next.delete('card')
        return next
      },
      { replace: true },
    )
  }

  const debouncedLast4 = useDebounce(last4, 400)
  const appliedLast4 = debouncedLast4.length === 4 ? debouncedLast4 : undefined
  const handleLast4Change = (value: string) => {
    setLast4(value)
    setPage(1)
  }

  const handleCurrencyChange = (value: CardCurrency | 'all') => {
    setCurrency(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } = useCards({
    page,
    limit: PAGE_SIZE,
    last4: appliedLast4,
    currency: currency === 'all' ? undefined : currency,
  })

  const searchPending =
    (last4 !== debouncedLast4 && last4.length === 4) || isFetching
  const searching = Boolean(appliedLast4) || currency !== 'all'

  const items = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rows = useMemo(() => items.map(mapCardToRow), [items])

  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + items.length

  const handleView = (row: CardRow) => setSelectedId(row.id)

  return (
    <>
      <Helmet>
        <title>Card Management · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <CardsSearch
          value={last4}
          onChange={handleLast4Change}
          currency={currency}
          onCurrencyChange={handleCurrencyChange}
          loading={searchPending}
        />

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            All Cards
          </h2>

          {isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : isLoading ? (
            <LoadingState label='Loading cards…' />
          ) : rows.length === 0 ? (
            <EmptyState
              title='No cards found.'
              description={
                searching
                  ? 'No cards match those filters.'
                  : 'There are no issued cards to display yet.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <CardsTable
                rows={rows}
                onView={handleView}
                className={cn(
                  'transition-opacity',
                  searchPending && 'pointer-events-none opacity-50',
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
        </div>
      </div>

      <CardDetailDrawer
        cardId={selectedId}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      />
    </>
  )
}
