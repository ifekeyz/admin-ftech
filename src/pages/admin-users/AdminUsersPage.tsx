import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader, useAdmins, useCreateAdmin, useDebounce } from '@/hooks'
import {
  ActionSuccessDialog,
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
} from '@/components/common'
import SearchIcon from '@/assets/svgs/SearchIcon'
import {
  AdminUsersTable,
  CreateAdminDialog,
  AdminDetailDrawer,
  mapAdminToRow,
  mapAdminToDetail,
  type AdminRow,
  type AdminDetail,
} from '@/components/admin-users'
import type { CreateAdminValues } from '@/components/admin-users/admin-users.schemas'
import type { Admin } from '@/types/admin'

const PAGE_SIZE = 20

export default function AdminUsersPage() {
  usePageHeader('Admin Users', 'Manage system users and access permissions')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [created, setCreated] = useState(false)

  const debouncedSearch = useDebounce(search.trim(), 400)
  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } = useAdmins({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
  })

  const createAdmin = useCreateAdmin()

  const admins = useMemo<Admin[]>(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const searching = debouncedSearch.length > 0
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + admins.length

  const rows = useMemo(() => admins.map(mapAdminToRow), [admins])

  const selected = useMemo<AdminDetail | null>(() => {
    const raw = selectedId ? admins.find((a) => a._id === selectedId) : undefined
    return raw ? mapAdminToDetail(raw) : null
  }, [selectedId, admins])

  const handleView = (row: AdminRow) => {
    setSelectedId(row.id)
    setDrawerOpen(true)
  }

  const handleCreate = async (values: CreateAdminValues) => {
    try {
      await createAdmin.mutateAsync({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        role: values.role as Admin['role'],
      })
      setCreateOpen(false)
      setCreated(true)
    } catch {
      // surfaced via createAdmin.error / InlineError in the dialog
    }
  }

  return (
    <>
      <Helmet>
        <title>Admin Users · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6'>
          <div className='flex flex-1 flex-col gap-3'>
            <h2 className='text-lg font-semibold text-foreground'>Search</h2>
            <div className='relative'>
              <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-black'>
                <span className='size-5'>
                  <SearchIcon />
                </span>
              </span>
              <input
                type='search'
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder='Search by admin name, email'
                aria-label='Search admins'
                className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
              />
            </div>
          </div>
          <button
            type='button'
            onClick={() => setCreateOpen(true)}
            className='shrink-0 rounded-full bg-navy-700 px-8 py-4 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            Create New Admin
          </button>
        </div>

        <div className='flex flex-1 flex-col rounded-[16px] bg-card p-5 sm:p-6'>
          {isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : isLoading ? (
            <LoadingState label='Loading admins…' />
          ) : rows.length === 0 ? (
            <EmptyState
              title='No admins found'
              description={
                searching
                  ? 'No admins match your search.'
                  : 'There are no admins to display yet.'
              }
            />
          ) : (
            <div
              className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}
            >
              <AdminUsersTable rows={rows} onView={handleView} />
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

      <CreateAdminDialog
        open={createOpen}
        onOpenChange={(open) => {
          setCreateOpen(open)
          if (!open) createAdmin.reset()
        }}
        onSubmit={handleCreate}
        isSubmitting={createAdmin.isPending}
        error={createAdmin.error}
      />

      <AdminDetailDrawer
        admin={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />

      <ActionSuccessDialog
        open={created}
        onOpenChange={setCreated}
        title='Admin Created'
        description='The new admin account has been created.'
      />
    </>
  )
}
