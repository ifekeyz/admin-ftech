import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { ActionSuccessDialog } from '@/components/common'
import SearchIcon from '@/assets/svgs/SearchIcon'
import {
  AdminUsersTable,
  CreateAdminDialog,
  AdminDetailDrawer,
  ADMINS,
  getAdminDetail,
  type AdminRow,
  type AdminDetail,
} from '@/components/admin-users'

export default function AdminUsersPage() {
  usePageHeader('Admin Users', 'Manage system users and access permissions')

  const [search, setSearch] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState<AdminDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [created, setCreated] = useState(false)

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return ADMINS
    return ADMINS.filter(
      (a) =>
        a.name.toLowerCase().includes(term) ||
        a.email.toLowerCase().includes(term),
    )
  }, [search])

  const handleView = (row: AdminRow) => {
    setSelected(getAdminDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Admin Users · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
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
                onChange={(e) => setSearch(e.target.value)}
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

        <div className='rounded-[16px] bg-card p-5 sm:p-6'>
          <AdminUsersTable rows={rows} onView={handleView} />
        </div>
      </div>

      <CreateAdminDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSubmit={(values) => {
          console.log('[admin-action]', 'create', values)
          setCreateOpen(false)
          setCreated(true)
        }}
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
