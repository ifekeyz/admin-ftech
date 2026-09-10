import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import {
  usePageHeader,
  useEmailCampaign,
  useEmailCampaignLogs,
} from '@/hooks'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  Pagination,
  ResponsiveTable,
} from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CAMPAIGN_LOG_COLUMNS, CampaignStatusBadge } from '@/components/email-campaigns'
import { cn, formatDateTime } from '@/lib/utils'
import type { EmailCampaignLog } from '@/types/email-campaign'

const PAGE_SIZE = 20
const LOG_STATUS_OPTIONS = ['All statuses', 'Sent', 'Failed', 'Pending'] as const
type LogStatusOption = (typeof LOG_STATUS_OPTIONS)[number]
const OPTION_STATUS: Record<LogStatusOption, string | undefined> = {
  'All statuses': undefined,
  Sent: 'sent',
  Failed: 'failed',
  Pending: 'pending',
}

export default function EmailCampaignDetailPage() {
  const { campaignId } = useParams<{ campaignId: string }>()
  const navigate = useNavigate()
  const [statusOption, setStatusOption] = useState<LogStatusOption>('All statuses')
  const [page, setPage] = useState(1)

  const campaignQuery = useEmailCampaign(campaignId ?? null)
  const campaign = campaignQuery.data

  usePageHeader(campaign?.subject ?? 'Email campaign', 'Campaign delivery detail')

  const logsQuery = useEmailCampaignLogs(campaignId ?? null, {
    page,
    limit: PAGE_SIZE,
    status: OPTION_STATUS[statusOption],
  })

  const logs = useMemo<EmailCampaignLog[]>(() => logsQuery.data?.items ?? [], [logsQuery.data])
  const total = logsQuery.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + logs.length

  const handleStatusChange = (next: LogStatusOption) => {
    setStatusOption(next)
    setPage(1)
  }

  const stats = campaign?.stats
  const tiles = stats
    ? [
        { label: 'Total', value: stats.total },
        { label: 'Sent', value: stats.sent },
        { label: 'Failed', value: stats.failed },
        { label: 'Pending', value: stats.pending },
      ]
    : []

  return (
    <>
      <Helmet>
        <title>{`${campaign?.subject ?? 'Campaign'} · Email Campaigns · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <button
          type='button'
          onClick={() => navigate('/notifications/email-campaigns')}
          className='inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back to campaigns
        </button>

        {campaignQuery.isError ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <ErrorState
              error={campaignQuery.error}
              onRetry={() => campaignQuery.refetch()}
            />
          </div>
        ) : campaignQuery.isLoading || !campaign ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <LoadingState label='Loading campaign…' />
          </div>
        ) : (
          <>
            <section className='rounded-[16px] bg-card p-5 sm:p-6'>
              <div className='flex flex-wrap items-start justify-between gap-3'>
                <div className='min-w-0'>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    {campaign.subject}
                  </h2>
                  <p className='mt-1 text-sm text-muted-foreground'>
                    {campaign.targetType === 'all'
                      ? 'Sent to all users'
                      : `Sent to ${campaign.targetUserIds?.length ?? 0} selected users`}{' '}
                    · Created {formatDateTime(campaign.createdAt)}
                  </p>
                </div>
                <CampaignStatusBadge status={campaign.status} />
              </div>

              {tiles.length > 0 && (
                <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4'>
                  {tiles.map((tile) => (
                    <div
                      key={tile.label}
                      className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'
                    >
                      <span className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
                        {tile.label}
                      </span>
                      <span className='text-lg font-bold text-foreground'>
                        {tile.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className='rounded-[16px] bg-card p-5 sm:p-6'>
              <h3 className='text-lg font-semibold text-foreground'>Email preview</h3>
              <div className='mt-3 overflow-hidden rounded-[10px] border border-[#F1F1F1]'>
                <iframe
                  title='Email preview'
                  sandbox=''
                  srcDoc={campaign.html}
                  className='h-[420px] w-full bg-white'
                />
              </div>
            </section>

            <section className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
                <div>
                  <h3 className='text-lg font-semibold text-foreground'>
                    Delivery logs
                  </h3>
                  <p className='mt-1 text-sm text-muted-foreground'>
                    Per-recipient delivery status for this campaign.
                  </p>
                </div>

                <Select
                  value={statusOption}
                  onValueChange={(value) =>
                    handleStatusChange((value ?? 'All statuses') as LogStatusOption)
                  }
                >
                  <SelectTrigger
                    aria-label='Filter delivery logs by status'
                    className='h-11! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm sm:w-[200px]'
                  >
                    <SelectValue placeholder='All statuses' />
                  </SelectTrigger>
                  <SelectContent>
                    {LOG_STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {logsQuery.isError ? (
                <ErrorState
                  error={logsQuery.error}
                  onRetry={() => logsQuery.refetch()}
                />
              ) : logsQuery.isLoading ? (
                <LoadingState label='Loading delivery logs…' />
              ) : logs.length === 0 ? (
                <EmptyState
                  title='No delivery logs'
                  description={
                    statusOption === 'All statuses'
                      ? 'No recipients have been logged for this campaign yet.'
                      : `No recipients with status "${statusOption.toLowerCase()}".`
                  }
                />
              ) : (
                <div className='flex flex-1 flex-col'>
                  <ResponsiveTable
                    columns={CAMPAIGN_LOG_COLUMNS}
                    rows={logs}
                    getRowKey={(row) => row._id}
                    minWidth={640}
                    className={cn(
                      'transition-opacity',
                      logsQuery.isFetching && 'pointer-events-none opacity-50',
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
            </section>
          </>
        )}
      </div>
    </>
  )
}
