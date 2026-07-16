import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { usePageHeader, useFieldAgentReport } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
} from '@/components/common'
import {
  FieldAgentsTable,
  mapFieldAgentToRow,
  type FieldAgentRow,
} from '@/components/field-agents'

const PAGE_SIZE = 20

export default function FieldAgentsPage() {
  usePageHeader('Field Agents', 'Track field agent performance and onboarded users')

  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useFieldAgentReport({ page, limit: PAGE_SIZE })

  const agents = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + agents.length

  const rows = useMemo(() => agents.map(mapFieldAgentToRow), [agents])

  const handleView = (row: FieldAgentRow) => {
    navigate(`/field-agents/${row.id}`)
  }

  return (
    <>
      <Helmet>
        <title>Field Agents · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState label='Loading field agents…' />
        ) : rows.length === 0 ? (
          <EmptyState title='No field agents found' />
        ) : (
          <div
            className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}
          >
            <FieldAgentsTable rows={rows} onView={handleView} />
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
    </>
  )
}
