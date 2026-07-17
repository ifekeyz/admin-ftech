import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { usePageHeader, useFieldAgentStaffUsers } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
} from '@/components/common'
import { Switch } from '@/components/ui/switch'
import {
  FieldAgentHeader,
  FieldAgentUsersTable,
  mapOnboardedUserToRow,
} from '@/components/field-agents'

const PAGE_SIZE = 20

export default function FieldAgentDetailPage() {
  const { staffId } = useParams<{ staffId: string }>()
  const [page, setPage] = useState(1)
  const [safeHavenOnly, setSafeHavenOnly] = useState(false)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useFieldAgentStaffUsers(staffId ?? null, {
      page,
      limit: PAGE_SIZE,
      safeHavenOnly: safeHavenOnly || undefined,
    })

  usePageHeader(
    data?.staff.fullName ?? 'Field Agent',
    'Users onboarded by this agent',
  )

  const users = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + users.length

  const rows = useMemo(() => users.map(mapOnboardedUserToRow), [users])

  const handleToggleSafeHaven = (checked: boolean) => {
    setSafeHavenOnly(checked)
    setPage(1)
  }

  return (
    <>
      <Helmet>
        <title>{`${data?.staff.fullName ?? 'Field Agent'} · Field Agents · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        {isError ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <ErrorState error={error} onRetry={() => refetch()} />
          </div>
        ) : isLoading ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <LoadingState label='Loading agent…' />
          </div>
        ) : (
          data && (
            <>
              {data.staff && (
                <FieldAgentHeader staff={data.staff} stats={data.stats} />
              )}

              <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
                <div className='flex items-center justify-between gap-4'>
                  <h3 className='text-lg font-semibold text-foreground'>
                    Onboarded Users
                  </h3>
                  <label className='flex items-center gap-2.5 text-sm font-medium text-foreground'>
                    SafeHaven only
                    <Switch
                      checked={safeHavenOnly}
                      onCheckedChange={handleToggleSafeHaven}
                      aria-label='Filter to SafeHaven users only'
                    />
                  </label>
                </div>

                {rows.length === 0 ? (
                  <EmptyState
                    title='No onboarded users found'
                    description={
                      safeHavenOnly
                        ? 'No SafeHaven users match this filter.'
                        : 'This agent has not onboarded any users yet.'
                    }
                  />
                ) : (
                  <div
                    className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}
                  >
                    <FieldAgentUsersTable rows={rows} />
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
        )}
      </div>
    </>
  )
}
