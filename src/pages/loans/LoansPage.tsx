import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination } from '@/components/common'
import {
  LoansFilters,
  LoansTable,
  LoanDetailDrawer,
  LOANS,
  LOANS_TOTAL,
  LOANS_PAGE_SIZE,
  getLoanDetail,
  type LoanRow,
  type LoanDetail,
  type LoanStatusFilter,
  type DateRange,
} from '@/components/loans'

export default function LoansPage() {
  usePageHeader('Loan Management', 'Review and manage all loan applications')

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<LoanStatusFilter>('All')
  const [dateRange, setDateRange] = useState<DateRange | ''>('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<LoanDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    return LOANS.filter((loan) => {
      const matchesSearch =
        !term ||
        loan.user.toLowerCase().includes(term) ||
        loan.loanId.toLowerCase().includes(term)
      const matchesStatus = status === 'All' || loan.status === status
      return matchesSearch && matchesStatus
    })
  }, [search, status])

  const totalPages = Math.ceil(LOANS_TOTAL / LOANS_PAGE_SIZE)
  const rangeStart = (page - 1) * LOANS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(LOANS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: LoanRow) => {
    setSelected(getLoanDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Loans · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <LoansFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />
        <LoansTable rows={rows} onView={handleView} />
        <div className='mt-auto'>
          <Pagination
            page={page}
            totalPages={totalPages}
            rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${LOANS_TOTAL}`}
            onPageChange={setPage}
          />
        </div>
      </div>

      <LoanDetailDrawer
        loan={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
