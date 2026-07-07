import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { EmptyState, Pagination } from '@/components/common'
import {
  BusinessAccountsSearch,
  BusinessAccountsTable,
  BusinessSummaryDrawer,
  BUSINESS_ACCOUNTS,
  BUSINESS_TOTAL,
  BUSINESS_PAGE_SIZE,
  getBusinessDetail,
} from '@/components/business'
import type { BusinessAccountRow, BusinessDetail } from '@/types/business'

export default function BusinessAccountsPage() {
  usePageHeader(
    'Business Accounts',
    'Search and manage business customer accounts',
  )

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<BusinessDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return BUSINESS_ACCOUNTS
    return BUSINESS_ACCOUNTS.filter(
      (b) =>
        b.businessName.toLowerCase().includes(term) ||
        b.accountNumber.includes(term),
    )
  }, [search])

  const totalPages = Math.ceil(BUSINESS_TOTAL / BUSINESS_PAGE_SIZE)
  const rangeStart = (page - 1) * BUSINESS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(BUSINESS_PAGE_SIZE, rows.length) - 1

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleView = (row: BusinessAccountRow) => {
    setSelected(getBusinessDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Business Accounts · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <BusinessAccountsSearch value={search} onChange={handleSearchChange} />

        {rows.length === 0 ? (
          <EmptyState
            title='No business accounts found.'
            description='No businesses match your search.'
          />
        ) : (
          <>
            <BusinessAccountsTable rows={rows} onView={handleView} />
            <div className='mt-auto'>
              <Pagination
                page={page}
                totalPages={totalPages}
                rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${BUSINESS_TOTAL}`}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </div>

      <BusinessSummaryDrawer
        business={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
