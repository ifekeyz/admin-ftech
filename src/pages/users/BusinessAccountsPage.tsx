import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader, useBusinessUsers, useDebounce } from '@/hooks'
import {
  Pagination,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/common'
import {
  BusinessAccountsSearch,
  BusinessAccountsTable,
  BusinessSummaryDrawer,
  mapBusinessToRow,
  type BusinessRow,
} from '@/components/business'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 20

export default function BusinessAccountsPage() {
  usePageHeader(
    'Business Accounts',
    'Search and manage business customer accounts',
  )

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('business')
  const drawerOpen = selectedId !== null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('business', id)
        else next.delete('business')
        return next
      },
      { replace: true },
    )
  }

  const debouncedSearch = useDebounce(search.trim(), 400)
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } =
    useBusinessUsers({
      page,
      limit: PAGE_SIZE,
      search: debouncedSearch || undefined,
    })

  const searchPending = search.trim() !== debouncedSearch || isFetching

  const items = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const searching = debouncedSearch.length > 0

  const rows = useMemo(() => items.map(mapBusinessToRow), [items])

  const handleView = (row: BusinessRow) => setSelectedId(row.id)

  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + items.length

  return (
    <>
      <Helmet>
        <title>Business Accounts · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <BusinessAccountsSearch
          value={search}
          onChange={handleSearchChange}
          loading={searchPending}
        />

        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState label='Loading business accounts…' />
        ) : rows.length === 0 ? (
          <EmptyState
            title='No business accounts found.'
            description={
              searching
                ? 'No businesses match your search.'
                : 'There are no business accounts to display yet.'
            }
          />
        ) : (
          <>
            <BusinessAccountsTable
              rows={rows}
              onView={handleView}
              className={cn(
                'transition-opacity',
                searchPending && 'pointer-events-none opacity-50',
              )}
            />
            <div className='mt-auto'>
              <Pagination
                page={page}
                totalPages={totalPages}
                rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>

      <BusinessSummaryDrawer
        businessId={selectedId}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      />
    </>
  )
}
