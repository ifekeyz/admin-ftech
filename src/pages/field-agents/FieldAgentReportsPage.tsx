import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { useAgentKpiSummary, useAgentReports, usePageHeader } from '@/hooks'
import {
  DatePicker,
  EmptyState,
  ErrorState,
  LoadingState,
  ResponsiveTable,
  type ResponsiveColumn,
} from '@/components/common'
import { AgentKpiTiles, TopAgentsPanel } from '@/components/field-agents'
import { formatCurrency } from '@/lib/utils'
import { fromDateMatchers, toDateMatchers } from '@/lib/date-range'
import type { AgentLeaderboardRow } from '@/types/agent-report'

const COLUMNS: ResponsiveColumn<AgentLeaderboardRow>[] = [
  {
    key: 'fullName',
    header: 'Agent',
    primary: true,
    headerClassName: 'w-[240px]',
    render: (row) => (
      <div>
        <p className='font-semibold'>{row.fullName.trim()}</p>
        <p className='text-xs text-muted-foreground'>
          {row.accountManagerIdentity}
        </p>
      </div>
    ),
  },
  {
    key: 'transactionCount',
    header: 'Transactions',
    headerClassName: 'w-[140px] whitespace-nowrap',
    render: (row) => row.transactionCount.toLocaleString(),
  },
  {
    key: 'totalEarnings',
    header: 'Total earnings',
    headerClassName: 'w-[160px] whitespace-nowrap',
    render: (row) => formatCurrency(row.totalEarnings, 'NGN'),
  },
]

function toApiDate(date?: Date) {
  return date ? format(date, 'yyyy-MM-dd') : undefined
}

export default function FieldAgentReportsPage() {
  usePageHeader(
    'Agent reports',
    'Compare agent earnings and transaction activity',
  )
  const navigate = useNavigate()
  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()

  const params = useMemo(
    () => ({ fromDate: toApiDate(fromDate), toDate: toApiDate(toDate) }),
    [fromDate, toDate],
  )
  const query = useAgentReports(params)
  const kpis = useAgentKpiSummary(params)
  const rows = query.data?.items ?? []

  return (
    <>
      <Helmet>
        <title>Agent reports · Field Agents · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <TopAgentsPanel />

        <section className='rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
            <div>
              <h2 className='text-xl font-bold text-foreground'>
                Performance leaderboard
              </h2>
              <p className='mt-1 text-sm text-muted-foreground'>
                Review agent earnings and transaction contribution for a
                selected period.
              </p>
            </div>

            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-90'>
              <DatePicker
                value={fromDate}
                onChange={setFromDate}
                placeholder='From date'
                ariaLabel='Report start date'
                className='h-11'
                disabled={fromDateMatchers(toDate)}
              />
              <DatePicker
                value={toDate}
                onChange={setToDate}
                placeholder='To date'
                ariaLabel='Report end date'
                className='h-11'
                disabled={toDateMatchers(fromDate)}
              />
            </div>
          </div>

          <div className='mt-5'>
            {kpis.isError ? (
              <ErrorState error={kpis.error} onRetry={() => kpis.refetch()} />
            ) : kpis.isLoading || !kpis.data ? (
              <LoadingState label='Loading agent KPIs…' />
            ) : (
              <AgentKpiTiles kpis={kpis.data.kpis} />
            )}
          </div>
        </section>

        <section className='flex flex-1 flex-col rounded-[16px] bg-card p-5 sm:p-6'>
          {query.isError ? (
            <ErrorState error={query.error} onRetry={() => query.refetch()} />
          ) : query.isLoading ? (
            <LoadingState label='Loading agent reports…' />
          ) : rows.length === 0 ? (
            <EmptyState
              title='No agent report data'
              description='Try a different date range or check back when agent activity is available.'
            />
          ) : (
            <ResponsiveTable
              columns={COLUMNS}
              rows={rows}
              getRowKey={(row) => row.staffId}
              minWidth={680}
              className={
                query.isFetching
                  ? 'pointer-events-none opacity-50 transition-opacity'
                  : ''
              }
              actionClassName='w-[90px] whitespace-nowrap'
              renderActions={(row) => (
                <button
                  type='button'
                  onClick={() => navigate(`/field-agents/${row.staffId}`)}
                  className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
                >
                  View
                </button>
              )}
            />
          )}
        </section>
      </div>
    </>
  )
}
