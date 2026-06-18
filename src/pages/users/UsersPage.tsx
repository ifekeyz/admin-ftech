import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  usePageHeader,
  useUsers,
  useUserSummary,
  useDebounce,
} from '@/hooks'
import {
  Pagination,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/common'
import {
  UsersSearch,
  UsersTable,
  UserDetailDrawer,
  mapUserToRow,
  mapSummaryToDetail,
  type UserRow,
} from '@/components/users'
import UsersIcon from '@/assets/svgs/UsersIcon'

const PAGE_SIZE = 20

export default function UsersPage() {
  usePageHeader('Users', 'Search and manage customer accounts')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const debouncedSearch = useDebounce(search.trim(), 400)
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const { data, isLoading, isError, error, refetch } = useUsers({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
  })

  const users = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const searching = debouncedSearch.length > 0

  const rows = useMemo(() => users.map(mapUserToRow), [users])

  const selectedUser = useMemo(
    () => users.find((u) => u.id === selectedId) ?? null,
    [users, selectedId],
  )

  const summaryQuery = useUserSummary(selectedId)

  const detail = useMemo(() => {
    if (!selectedUser || !summaryQuery.data) return null
    return mapSummaryToDetail(selectedUser, summaryQuery.data)
  }, [selectedUser, summaryQuery.data])

  const handleView = (row: UserRow) => {
    setSelectedId(row.id)
    setDrawerOpen(true)
  }

  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + users.length

  return (
    <>
      <Helmet>
        <title>Users · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <UsersSearch value={search} onChange={handleSearchChange} />

        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState label='Loading users…' />
        ) : rows.length === 0 ? (
          <EmptyState
            icon={<UsersIcon />}
            title='No users found'
            description={
              searching
                ? 'No users match your search.'
                : 'There are no users to display yet.'
            }
          />
        ) : (
          <UsersTable rows={rows} onView={handleView} />
        )}

        {!isError && !isLoading && total > 0 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
            onPageChange={setPage}
          />
        )}
      </div>

      <UserDetailDrawer
        user={detail}
        name={selectedUser ? mapUserToRow(selectedUser).name : ''}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        isLoading={summaryQuery.isLoading}
        isError={summaryQuery.isError}
        error={summaryQuery.error}
        onRetry={() => summaryQuery.refetch()}
      />
    </>
  )
}
