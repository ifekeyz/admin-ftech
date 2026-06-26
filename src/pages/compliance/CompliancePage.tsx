import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination, SegmentedTabs } from '@/components/common'
import {
  FlaggedTable,
  CasesTable,
  CaseDetailDrawer,
  COMPLIANCE_TABS,
  COMPLIANCE_TOTAL,
  COMPLIANCE_PAGE_SIZE,
  FLAGGED,
  CASES,
  getCaseFromFlagged,
  getCaseFromCase,
  type ComplianceTab,
  type FlaggedRow,
  type CaseRow,
  type CaseDetail,
} from '@/components/compliance'

export default function CompliancePage() {
  usePageHeader(
    'Compliance & AML',
    'Review flagged transactions and manage investigation cases',
  )

  const [tab, setTab] = useState<ComplianceTab>('Flagged Items')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<CaseDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = tab === 'Flagged Items' ? FLAGGED : CASES

  const totalPages = Math.ceil(COMPLIANCE_TOTAL / COMPLIANCE_PAGE_SIZE)
  const rangeStart = (page - 1) * COMPLIANCE_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(COMPLIANCE_PAGE_SIZE, rows.length) - 1

  const handleTabChange = (next: ComplianceTab) => {
    setTab(next)
    setPage(1)
  }

  const openCase = (detail: CaseDetail) => {
    setSelected(detail)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Compliance · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <SegmentedTabs
          tabs={COMPLIANCE_TABS}
          active={tab}
          onChange={handleTabChange}
        />

        {tab === 'Flagged Items' ? (
          <FlaggedTable
            rows={FLAGGED}
            onView={(row: FlaggedRow) => openCase(getCaseFromFlagged(row))}
          />
        ) : (
          <CasesTable
            rows={CASES}
            onView={(row: CaseRow) => openCase(getCaseFromCase(row))}
          />
        )}

        <div className='mt-auto'>
          <Pagination
            page={page}
            totalPages={totalPages}
            rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${COMPLIANCE_TOTAL}`}
            onPageChange={setPage}
          />
        </div>
      </div>

      <CaseDetailDrawer
        caseItem={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
