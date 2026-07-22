import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader, useFraudLogs } from '@/hooks'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  Pagination,
  SegmentedTabs,
} from '@/components/common'
import {
  FlaggedTable,
  CasesTable,
  CaseDetailDrawer,
  mapFraudLogToFlaggedRow,
  COMPLIANCE_TABS,
  CASES_TOTAL,
  CASES_PAGE_SIZE,
  CASES,
  getCaseFromCase,
  type ComplianceTab,
  type CaseRow,
  type CaseDetail,
} from '@/components/compliance'

const FLAGGED_PAGE_SIZE = 20

export default function CompliancePage() {
  usePageHeader(
    'Compliance & AML',
    'Review flagged transactions and manage investigation cases',
  )

  const [tab, setTab] = useState<ComplianceTab>('Flagged Items')
  const [flaggedPage, setFlaggedPage] = useState(1)
  const [casesPage, setCasesPage] = useState(1)
  const [selected, setSelected] = useState<CaseDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const flaggedQuery = useFraudLogs({
    page: flaggedPage,
    limit: FLAGGED_PAGE_SIZE,
  })
  const flaggedItems = useMemo(
    () => flaggedQuery.data?.items ?? [],
    [flaggedQuery.data],
  )
  const flaggedRows = useMemo(
    () => flaggedItems.map(mapFraudLogToFlaggedRow),
    [flaggedItems],
  )
  const flaggedTotal = flaggedQuery.data?.total ?? 0
  const flaggedTotalPages = Math.max(
    1,
    Math.ceil(flaggedTotal / FLAGGED_PAGE_SIZE),
  )

  const casesTotalPages = Math.ceil(CASES_TOTAL / CASES_PAGE_SIZE)
  const casesRangeStart = (casesPage - 1) * CASES_PAGE_SIZE + 1
  const casesRangeEnd = casesRangeStart + Math.min(CASES_PAGE_SIZE, CASES.length) - 1

  const handleTabChange = (next: ComplianceTab) => {
    setTab(next)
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
          flaggedQuery.isError ? (
            <ErrorState
              error={flaggedQuery.error}
              onRetry={() => flaggedQuery.refetch()}
            />
          ) : flaggedQuery.isLoading ? (
            <LoadingState label='Loading flagged items…' />
          ) : flaggedRows.length === 0 ? (
            <EmptyState
              title='No flagged items.'
              description='Transactions flagged by fraud rules will appear here.'
            />
          ) : (
            <>
              <FlaggedTable
                rows={flaggedRows}
                className={
                  flaggedQuery.isFetching
                    ? 'pointer-events-none opacity-50 transition-opacity'
                    : 'transition-opacity'
                }
              />
              <div className='mt-auto'>
                <Pagination
                  page={flaggedPage}
                  totalPages={flaggedTotalPages}
                  rangeLabel={`Showing ${(flaggedPage - 1) * FLAGGED_PAGE_SIZE + 1}–${(flaggedPage - 1) * FLAGGED_PAGE_SIZE + flaggedItems.length} of ${flaggedTotal}`}
                  onPageChange={setFlaggedPage}
                />
              </div>
            </>
          )
        ) : (
          <>
            <CasesTable
              rows={CASES}
              onView={(row: CaseRow) => openCase(getCaseFromCase(row))}
            />
            <div className='mt-auto'>
              <Pagination
                page={casesPage}
                totalPages={casesTotalPages}
                rangeLabel={`Showing ${casesRangeStart}–${casesRangeEnd} of ${CASES_TOTAL}`}
                onPageChange={setCasesPage}
              />
            </div>
          </>
        )}
      </div>

      <CaseDetailDrawer
        caseItem={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
