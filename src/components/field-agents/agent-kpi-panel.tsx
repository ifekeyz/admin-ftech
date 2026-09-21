import { useMemo, useState } from 'react'
import { useAgentKpiDetail } from '@/hooks'
import { cn } from '@/lib/utils'
import { fromDateMatchers, toApiDate, toDateMatchers } from '@/lib/date-range'
import {
  DatePicker,
  ErrorState,
  LoadingState,
} from '@/components/common'
import { AgentKpiTiles } from './agent-kpi-tiles'
import { AgentKpiTrendChart } from './agent-kpi-trend-chart'

interface AgentKpiPanelProps {
  staffId: string
}

export function AgentKpiPanel({ staffId }: AgentKpiPanelProps) {
  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()

  const params = useMemo(
    () => ({ fromDate: toApiDate(fromDate), toDate: toApiDate(toDate) }),
    [fromDate, toDate],
  )
  const { data, isLoading, isFetching, isError, error, refetch } =
    useAgentKpiDetail(staffId, params)

  const hasDateFilter = Boolean(fromDate || toDate)

  return (
    <div className='flex flex-col gap-5'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <h3 className='text-lg font-semibold text-foreground'>Agent KPIs</h3>
          <p className='mt-1 text-sm text-muted-foreground'>
            {hasDateFilter
              ? 'Performance for the selected dates.'
              : 'Performance this month, to date.'}
          </p>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <DatePicker
            value={fromDate}
            onChange={setFromDate}
            placeholder='From'
            ariaLabel='KPI start date'
            className='h-9! w-36 text-xs'
            disabled={fromDateMatchers(toDate)}
          />
          <DatePicker
            value={toDate}
            onChange={setToDate}
            placeholder='To'
            ariaLabel='KPI end date'
            className='h-9! w-36 text-xs'
            disabled={toDateMatchers(fromDate)}
          />
          <button
            type='button'
            onClick={() => {
              setFromDate(undefined)
              setToDate(undefined)
            }}
            disabled={!hasDateFilter}
            aria-hidden={!hasDateFilter}
            tabIndex={hasDateFilter ? 0 : -1}
            className={cn(
              'text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground',
              !hasDateFilter && 'invisible',
            )}
          >
            Clear
          </button>
        </div>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading agent KPIs…' />
      ) : (
        <div
          className={cn(
            'flex flex-col gap-5 transition-opacity',
            isFetching && 'pointer-events-none opacity-50',
          )}
        >
          <AgentKpiTiles kpis={data.kpis} />
          <AgentKpiTrendChart data={data.monthlyTrend} />
        </div>
      )}
    </div>
  )
}
