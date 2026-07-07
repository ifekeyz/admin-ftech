import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import {
  usePageHeader,
  useUsers,
  useUser,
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
  mapToUserDetail,
  type UserRow,
} from '@/components/users'
import type { UserListItem } from '@/types/user'
import UsersIcon from '@/assets/svgs/UsersIcon'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 20

export default function UsersPage() {
  usePageHeader('Users', 'Search and manage customer accounts')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedId = searchParams.get('user')
  const drawerOpen = selectedId !== null

  const setSelectedId = (id: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (id) next.set('user', id)
        else next.delete('user')
        return next
      },
      { replace: true }
    )
  }

  const debouncedSearch = useDebounce(search.trim(), 400)
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } = useUsers({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
  })

  const searchPending = search.trim() !== debouncedSearch || isFetching

  const users = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const searching = debouncedSearch.length > 0

  const rows = useMemo(() => users.map(mapUserToRow), [users])

  const summaryQuery = useUserSummary(selectedId)
  const userQuery = useUser(selectedId)

  const selectedUser = useMemo<UserListItem | null>(() => {
    const fromList = users.find((u) => u.id === selectedId)
    if (fromList) return fromList
    const summary = summaryQuery.data
    if (!selectedId || !summary) return null
    return {
      id: selectedId,
      email: summary.personal?.email ?? '',
      fullName: null,
      phoneNumber: summary.personal?.phone ?? null,
      ngnAccountBalance: 0,
      isCompleted: summary.kyc?.isCompleted ?? false,
      kycStage: summary.kyc?.kycStage ?? 'none',
    }
  }, [users, selectedId, summaryQuery.data])

  const detail = useMemo(() => {
    if (!selectedUser || !summaryQuery.data) return null
    return mapToUserDetail(selectedUser, userQuery.data, summaryQuery.data)
  }, [selectedUser, userQuery.data, summaryQuery.data])

  const handleView = (row: UserRow) => {
    setSelectedId(row.id)
  }

  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + users.length

  return (
    <>
      <Helmet>
        <title>Users · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <UsersSearch
          value={search}
          onChange={handleSearchChange}
          loading={searchPending}
        />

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
          <UsersTable
            rows={rows}
            onView={handleView}
            className={cn(
              'transition-opacity',
              searchPending && 'opacity-50 pointer-events-none'
            )}
          />
        )}

        {!isError && !isLoading && total > 0 && (
          <div className='mt-auto'>
            <Pagination
              page={page}
              totalPages={totalPages}
              rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>

      <UserDetailDrawer
        user={detail}
        name={selectedUser ? mapUserToRow(selectedUser).name : ''}
        open={drawerOpen}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
        isLoading={summaryQuery.isLoading || userQuery.isLoading}
        isError={summaryQuery.isError || userQuery.isError}
        error={summaryQuery.error ?? userQuery.error}
        onRetry={() => {
          summaryQuery.refetch()
          userQuery.refetch()
        }}
      />
    </>
  )
}
