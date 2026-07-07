import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import { EmptyState, Pagination } from '@/components/common'
import {
  BusinessAccountsTable,
  BUSINESS_ACCOUNTS,
  BUSINESS_TOTAL,
  BUSINESS_PAGE_SIZE,
} from '@/components/business'
import type { BusinessAccountRow } from '@/types/business'

export default function BusinessAccountsPage() {
  usePageHeader(
    'Business Accounts',
    'Search and manage business customer accounts',
  )

  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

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

  const handleView = (row: BusinessAccountRow) => {
    navigate(`/users/business/${row.id}`)
  }

  return (
    <>
      <Helmet>
        <title>Business Accounts · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <div className='relative max-w-md'>
          <input
            type='search'
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder='Search by business name or account number'
            aria-label='Search business accounts'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>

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
    </>
  )
}
