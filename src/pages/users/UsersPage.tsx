import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination } from '@/components/common'
import {
  UsersSearch,
  UsersTable,
  UserDetailDrawer,
  USERS,
  USERS_TOTAL,
  USERS_PAGE_SIZE,
  getUserDetail,
  type UserRow,
  type UserDetail,
} from '@/components/users'

export default function UsersPage() {
  usePageHeader('Users', 'Search and manage customer accounts')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<UserDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return USERS
    return USERS.filter(
      (u) =>
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term) ||
        u.phone.includes(term)
    )
  }, [search])

  const totalPages = Math.ceil(USERS_TOTAL / USERS_PAGE_SIZE)
  const rangeStart = (page - 1) * USERS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(USERS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: UserRow) => {
    setSelected(getUserDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Users · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <UsersSearch value={search} onChange={setSearch} />
        <UsersTable rows={rows} onView={handleView} />
        <Pagination
          page={page}
          totalPages={totalPages}
          rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${USERS_TOTAL}`}
          onPageChange={setPage}
        />
      </div>

      <UserDetailDrawer
        user={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
