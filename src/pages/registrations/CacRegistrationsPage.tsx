import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import { usePageHeader, useCacRegistrations, useDebounce } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
} from '@/components/common'
import {
  RegistrationsTable,
  RegistrationsSearch,
  CAC_COLUMNS,
  CacDetailDrawer,
  mapCacRegistrationToRow,
  REGISTRATIONS_PAGE_SIZE,
  REGISTRATIONS_MIN_SEARCH_LENGTH,
  type CacRegistrationRow,
} from '@/components/registrations'
import { cn } from '@/lib/utils'

export default function CacRegistrationsPage() {
  usePageHeader(
    'CAC Registrations',
    'Review submitted CAC business name registrations',
  )

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('id')
  const drawerOpen = selectedId !== null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('id', id)
        else next.delete('id')
        return next
      },
      { replace: true },
    )
  }

  const debouncedSearch = useDebounce(search.trim(), 400)
  const activeSearch =
    debouncedSearch.length === 0 || debouncedSearch.length >= REGISTRATIONS_MIN_SEARCH_LENGTH
      ? debouncedSearch
      : ''
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } =
    useCacRegistrations({
      page,
      limit: REGISTRATIONS_PAGE_SIZE,
      search: activeSearch || undefined,
    })

  const searchPending = search.trim() !== debouncedSearch || isFetching
  const searching = activeSearch.length > 0

  const items = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / REGISTRATIONS_PAGE_SIZE))
  const rows = useMemo(() => items.map(mapCacRegistrationToRow), [items])

  const rangeStart = total === 0 ? 0 : (page - 1) * REGISTRATIONS_PAGE_SIZE + 1
  const rangeEnd = (page - 1) * REGISTRATIONS_PAGE_SIZE + items.length

  const handleView = (row: CacRegistrationRow) => setSelectedId(row.id)

  return (
    <>
      <Helmet>
        <title>CAC Registrations · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <RegistrationsSearch
          value={search}
          onChange={handleSearchChange}
          placeholder='Search by business name, email or phone'
          loading={searchPending}
        />

        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState />
        ) : rows.length === 0 ? (
          <EmptyState
            title='No CAC registrations found.'
            description={
              searching
                ? 'No registrations match your search.'
                : 'There are no CAC registrations to display yet.'
            }
          />
        ) : (
          <div className='flex flex-1 flex-col'>
            <RegistrationsTable
              columns={CAC_COLUMNS}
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

      <CacDetailDrawer
        id={selectedId}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      />
    </>
  )
}
