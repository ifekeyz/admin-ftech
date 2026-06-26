import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { useKycDocuments } from '@/hooks/queries/use-kyc'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  SegmentedTabs,
  Pagination,
} from '@/components/common'
import {
  KycTable,
  KycDetailDrawer,
  KYC_TABS,
  mapKycDocumentToRow,
  mapKycDocumentToDetail,
  tabToApiStatus,
  type KycTab,
  type KycDetail,
} from '@/components/kyc'
import type { KycDocumentItem } from '@/types/kyc'

const PAGE_SIZE = 20

export default function KycPage() {
  usePageHeader('KYC Management', 'Review and process customer verification requests')

  const [tab, setTab] = useState<KycTab>('Pending')
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data, isLoading, isFetching, isError, error, refetch } = useKycDocuments({
    status: tabToApiStatus(tab),
    page,
    limit: PAGE_SIZE,
  })

  const documents = useMemo<KycDocumentItem[]>(() => data?.items ?? [], [data])
  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1
  const rangeStart = (page - 1) * PAGE_SIZE + 1
  const rangeEnd = Math.min(page * PAGE_SIZE, data?.total ?? 0)

  const rows = useMemo(() => documents.map(mapKycDocumentToRow), [documents])

  const docMap = useMemo(
    () => new Map(documents.map((d) => [d._id, d])),
    [documents],
  )

  const selected = useMemo<KycDetail | null>(() => {
    const raw = selectedId ? docMap.get(selectedId) : undefined
    return raw ? mapKycDocumentToDetail(raw) : null
  }, [selectedId, docMap])

  const handleTabChange = (next: KycTab) => {
    setTab(next)
    setPage(1)
  }

  const handleReview = (row: { id: string }) => {
    setSelectedId(row.id)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>KYC · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <SegmentedTabs tabs={KYC_TABS} active={tab} onChange={handleTabChange} />

        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : rows.length === 0 ? (
          <EmptyState title={`No ${tab.toLowerCase()} KYC requests.`} />
        ) : (
          <div className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}>
            <KycTable rows={rows} onReview={handleReview} />
            <div className='mt-auto pt-6'>
              <Pagination
                page={page}
                totalPages={totalPages}
                rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${data?.total ?? 0}`}
                onPageChange={setPage}
              />
            </div>
          </div>
        )}
      </div>

      <KycDetailDrawer
        kyc={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
