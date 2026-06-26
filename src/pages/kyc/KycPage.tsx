import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { useKycDocuments } from '@/hooks/queries/use-kyc'
import { LoadingState, ErrorState, EmptyState, SegmentedTabs } from '@/components/common'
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

export default function KycPage() {
  usePageHeader('KYC Management', 'Review and process customer verification requests')

  const [tab, setTab] = useState<KycTab>('Pending')
  const [selected, setSelected] = useState<KycDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const { data, isLoading, isError, error, refetch } = useKycDocuments({
    status: tabToApiStatus(tab),
    page: 1,
    limit: 50,
  })

  const documents = useMemo<KycDocumentItem[]>(() => data ?? [], [data])
  const rows = useMemo(() => documents.map(mapKycDocumentToRow), [documents])

  const docMap = useMemo(
    () => new Map(documents.map((d) => [d._id, d])),
    [documents],
  )

  const handleTabChange = (next: KycTab) => {
    setTab(next)
  }

  const handleReview = (row: { id: string }) => {
    const raw = docMap.get(row.id)
    if (raw) {
      setSelected(mapKycDocumentToDetail(raw))
      setDrawerOpen(true)
    }
  }

  return (
    <>
      <Helmet>
        <title>KYC · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <SegmentedTabs tabs={KYC_TABS} active={tab} onChange={handleTabChange} />

        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : rows.length === 0 ? (
          <EmptyState title={`No ${tab.toLowerCase()} KYC requests.`} />
        ) : (
          <KycTable rows={rows} onReview={handleReview} />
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
