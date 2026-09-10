import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { format } from 'date-fns'
import { usePageHeader, useSoftposStats } from '@/hooks'
import {
  DatePicker,
  ErrorState,
  LoadingState,
} from '@/components/common'
import { SoftposStatTiles, SoftposVolumeChart } from '@/components/softpos'
import { cn } from '@/lib/utils'
import { fromDateMatchers, toDateMatchers } from '@/lib/date-range'

function toApiDate(date?: Date) {
  return date ? format(date, 'yyyy-MM-dd') : undefined
}

export default function SoftposOverviewPage() {
  usePageHeader('SoftPOS', 'Sales, settlements and float activity on SoftPOS')

  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()

  const statsParams = useMemo(
    () => ({ fromDate: toApiDate(fromDate), toDate: toApiDate(toDate) }),
    [fromDate, toDate],
  )
  const statsQuery = useSoftposStats(statsParams)
  const stats = statsQuery.data
  const hasDateFilter = Boolean(fromDate || toDate)

  const clearDates = () => {
    setFromDate(undefined)
    setToDate(undefined)
  }

  return (
    <>
      <Helmet>
        <title>SoftPOS Overview · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <section className='rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between'>
            <div>
              <h2 className='text-lg font-bold text-foreground'>Overview</h2>
              <p className='mt-1 text-sm text-muted-foreground'>
                {hasDateFilter
                  ? 'Metrics for the selected date range.'
                  : 'All-time SoftPOS metrics. Pick a date range to narrow it down.'}
              </p>
            </div>

            <div className='flex flex-wrap items-end gap-3'>
              <DatePicker
                value={fromDate}
                onChange={setFromDate}
                placeholder='From date'
                ariaLabel='SoftPOS stats start date'
                className='h-11'
                disabled={fromDateMatchers(toDate)}
              />
              <DatePicker
                value={toDate}
                onChange={setToDate}
                placeholder='To date'
                ariaLabel='SoftPOS stats end date'
                className='h-11'
                disabled={toDateMatchers(fromDate)}
              />
              {hasDateFilter && (
                <button
                  type='button'
                  onClick={clearDates}
                  className='h-11 rounded-full px-4 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className='mt-5'>
            {statsQuery.isError ? (
              <ErrorState
                error={statsQuery.error}
                onRetry={() => statsQuery.refetch()}
              />
            ) : statsQuery.isLoading || !stats ? (
              <LoadingState label='Loading SoftPOS stats…' />
            ) : (
              <div
                className={cn(
                  'flex flex-col gap-5 transition-opacity',
                  statsQuery.isFetching && 'pointer-events-none opacity-50',
                )}
              >
                <SoftposStatTiles stats={stats} />
                <SoftposVolumeChart data={stats.dailyVolume} />
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  )
}
