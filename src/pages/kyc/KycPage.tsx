import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination, SegmentedTabs } from '@/components/common'
import {
  KycTable,
  KycDetailDrawer,
  KYC_TABS,
  KYC_TOTAL,
  KYC_PAGE_SIZE,
  getRowsForTab,
  getKycDetail,
  type KycTab,
  type KycRow,
  type KycDetail,
} from '@/components/kyc'

export default function KycPage() {
  usePageHeader('KYC Management', 'Review and process customer verification requests')

  const [tab, setTab] = useState<KycTab>('Pending')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<KycDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => getRowsForTab(tab), [tab])

  const totalPages = Math.ceil(KYC_TOTAL / KYC_PAGE_SIZE)
  const rangeStart = (page - 1) * KYC_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(KYC_PAGE_SIZE, rows.length) - 1

  const handleTabChange = (next: KycTab) => {
    setTab(next)
    setPage(1)
  }

  const handleReview = (row: KycRow) => {
    setSelected(getKycDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>KYC · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <SegmentedTabs tabs={KYC_TABS} active={tab} onChange={handleTabChange} />
        <KycTable rows={rows} onReview={handleReview} />
        <Pagination
          page={page}
          totalPages={totalPages}
          rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${KYC_TOTAL}`}
          onPageChange={setPage}
        />
      </div>

      <KycDetailDrawer
        kyc={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
