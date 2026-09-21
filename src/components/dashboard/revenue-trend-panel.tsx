import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format } from 'date-fns'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { cn, formatNaira, formatNairaCompact } from '@/lib/utils'
import { fromDateMatchers, toDateMatchers } from '@/lib/date-range'
import { useRevenueTrend } from '@/hooks'
import {
  DatePicker,
  EmptyState,
  ErrorState,
  LoadingState,
  SegmentedTabs,
} from '@/components/common'
import {
  buildRevenueTrend,
  formatPointLabel,
  previousWindow,
  resolveWindow,
  toApiDate,
} from './revenue-trend.utils'
import {
  GRANULARITY_BY_TAB,
  GRANULARITY_TABS,
  PREVIOUS_PERIOD_LABEL,
  type GranularityTab,
} from './revenue-trend.data'

export function RevenueTrendPanel() {
  const [tab, setTab] = useState<GranularityTab>('Daily')
  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()

  const granularity = GRANULARITY_BY_TAB[tab]
  const window = useMemo(
    () => resolveWindow(granularity, fromDate, toDate),
    [granularity, fromDate, toDate],
  )
  // Fetch the previous window too, so the % change needs no extra request.
  const params = useMemo(
    () => ({
      fromDate: toApiDate(previousWindow(window).from),
      toDate: toApiDate(window.to),
    }),
    [window],
  )
  const { data, isLoading, isFetching, isError, error, refetch } =
    useRevenueTrend(params)

  const trend = useMemo(
    () =>
      data
        ? buildRevenueTrend(data.dailyRevenue, granularity, window)
        : undefined,
    [data, granularity, window],
  )

  const points = useMemo(
    () =>
      (trend?.points ?? []).map((point) => ({
        label: formatPointLabel(point, granularity),
        revenue: point.revenue,
        transactionCount: point.transactionCount,
      })),
    [trend, granularity],
  )

  const periodLabel = `${format(window.from, 'd MMM yyyy')} – ${format(window.to, 'd MMM yyyy')}`
  const hasDateFilter = Boolean(fromDate || toDate)
  const change = trend?.changePercentage ?? 0
  const isUp = change >= 0
  const TrendIcon = isUp ? TrendingUp : TrendingDown

  return (
    <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between'>
        <div>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            Revenue Trend
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            Revenue earned over time
            {hasDateFilter ? ' for the selected dates' : ''}
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <DatePicker
            value={fromDate}
            onChange={setFromDate}
            placeholder='From'
            ariaLabel='Revenue trend start date'
            className='h-9! w-36 text-xs'
            disabled={fromDateMatchers(toDate)}
          />
          <DatePicker
            value={toDate}
            onChange={setToDate}
            placeholder='To'
            ariaLabel='Revenue trend end date'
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

      <div className='sm:max-w-sm'>
        <SegmentedTabs tabs={GRANULARITY_TABS} active={tab} onChange={setTab} />
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !trend ? (
        <LoadingState label='Loading revenue trend…' />
      ) : points.length === 0 ? (
        <EmptyState
          title='No revenue data'
          description='No revenue was recorded in this date range.'
        />
      ) : (
        <div
          className={cn(
            'flex flex-col gap-5 transition-opacity',
            isFetching && 'pointer-events-none opacity-50',
          )}
        >
          <div className='flex flex-col gap-2'>
            <p className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
              Total revenue · {periodLabel}
            </p>
            <div className='flex flex-wrap items-end gap-x-4 gap-y-1'>
              <p className='text-3xl leading-none font-bold text-foreground'>
                {formatNaira(trend.totalRevenue)}
              </p>
              <p
                className={cn(
                  'flex items-center gap-1 text-sm font-semibold',
                  isUp ? 'text-brand-700' : 'text-red-600',
                )}
              >
                <TrendIcon className='size-4' />
                {isUp ? '+' : ''}
                {change}%
                <span className='font-normal text-muted-foreground'>
                  {PREVIOUS_PERIOD_LABEL}
                </span>
              </p>
            </div>
          </div>

          <div className='h-[280px] w-full'>
            <ResponsiveContainer width='100%' height='100%'>
              <AreaChart
                data={points}
                margin={{ top: 10, right: 12, bottom: 0, left: 4 }}
              >
                <defs>
                  <linearGradient id='revenueTrend' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='0%' stopColor='#A1CF70' stopOpacity={0.35} />
                    <stop offset='100%' stopColor='#A1CF70' stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray='4 4' stroke='#E5E7EB' />
                <XAxis
                  dataKey='label'
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#868686', fontSize: 12 }}
                  dy={8}
                  minTickGap={24}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#868686', fontSize: 12 }}
                  tickFormatter={(value: number) => formatNairaCompact(value)}
                  width={64}
                />
                <Tooltip
                  formatter={(value) =>
                    [formatNaira(Number(value)), 'Revenue'] as [string, string]
                  }
                  labelStyle={{ color: '#0B2545', fontWeight: 600 }}
                  contentStyle={{
                    borderRadius: 10,
                    border: '1px solid #F1F1F1',
                    fontSize: 12,
                  }}
                />
                <Area
                  type='monotone'
                  dataKey='revenue'
                  stroke='#6B8A4B'
                  strokeWidth={2.5}
                  fill='url(#revenueTrend)'
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
