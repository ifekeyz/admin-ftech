import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { usePageHeader, useEmailCampaigns } from '@/hooks'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  Pagination,
  ResponsiveTable,
} from '@/components/common'
import { EMAIL_CAMPAIGN_COLUMNS } from '@/components/email-campaigns'
import { cn } from '@/lib/utils'
import type { EmailCampaign } from '@/types/email-campaign'

const PAGE_SIZE = 20

export default function EmailCampaignsPage() {
  usePageHeader(
    'Email Campaigns',
    'Broadcast emails to customers and track delivery',
  )

  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const { data, isLoading, isFetching, isError, error, refetch } = useEmailCampaigns({
    page,
    limit: PAGE_SIZE,
  })

  const items = useMemo<EmailCampaign[]>(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + items.length

  return (
    <>
      <Helmet>
        <title>Email Campaigns · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <section className='flex flex-col gap-4 rounded-[16px] bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
          <div>
            <h2 className='text-lg font-bold text-foreground'>All campaigns</h2>
            <p className='text-sm text-muted-foreground'>
              {total} campaign{total === 1 ? '' : 's'} created
            </p>
          </div>
          <button
            type='button'
            onClick={() => navigate('/notifications/email-campaigns/new')}
            className='self-start rounded-full bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 sm:self-auto'
          >
            New campaign
          </button>
        </section>

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          {isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : isLoading ? (
            <LoadingState label='Loading campaigns…' />
          ) : items.length === 0 ? (
            <EmptyState
              title='No campaigns yet'
              description='Create your first email campaign to reach customers.'
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <ResponsiveTable
                columns={EMAIL_CAMPAIGN_COLUMNS}
                rows={items}
                getRowKey={(row) => row._id}
                minWidth={960}
                onRowClick={(row) =>
                  navigate(`/notifications/email-campaigns/${row._id}`)
                }
                className={cn(
                  'transition-opacity',
                  isFetching && 'pointer-events-none opacity-50',
                )}
                actionClassName='w-[90px] whitespace-nowrap'
                renderActions={(row) => (
                  <button
                    type='button'
                    onClick={() =>
                      navigate(`/notifications/email-campaigns/${row._id}`)
                    }
                    className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                  >
                    View
                  </button>
                )}
              />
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
      </div>
    </>
  )
}
