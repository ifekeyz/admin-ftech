import { useMemo, useState } from 'react'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { useTransactionVolume } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  DatePicker,
} from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  TRANSACTION_VOLUME_PERIOD_OPTIONS,
  TRANSACTION_VOLUME_YEAR_OPTIONS,
} from './dashboard.data'
import { CategoryDonut } from './category-donut'
import { TopTransactionTypes } from './top-transaction-types'
import type { TransactionVolumePeriod } from '@/types/dashboard'

const CURRENT_YEAR = new Date().getFullYear()

export function TransactionVolumeBreakdown() {
  const [period, setPeriod] = useState<TransactionVolumePeriod>('all_time')
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [year, setYear] = useState<string>(String(CURRENT_YEAR))

  const params = useMemo(() => {
    if (period === 'enter_date') {
      return date
        ? { period, enterDate: format(date, 'yyyy-MM-dd') }
        : undefined
    }
    if (period === 'enter_year') {
      return { period, enterYear: year }
    }
    return { period }
  }, [period, date, year])

  const enabled = period !== 'enter_date' || Boolean(date)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useTransactionVolume(params, { enabled })

  return (
    <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex flex-col gap-3'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            Volume Breakdown
          </h2>
          <div
            role='radiogroup'
            aria-label='Filter by period'
            className='inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-muted p-1 sm:self-auto'
          >
            {TRANSACTION_VOLUME_PERIOD_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type='button'
                role='radio'
                aria-checked={period === opt.value}
                onClick={() => setPeriod(opt.value)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
                  period === opt.value
                    ? 'bg-navy-700 text-white'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {period === 'enter_date' && (
          <div className='flex justify-end'>
            <DatePicker
              value={date}
              onChange={setDate}
              ariaLabel='Pick a date'
              className='h-9! w-[160px] text-xs'
            />
          </div>
        )}
        {period === 'enter_year' && (
          <div className='flex justify-end'>
            <Select
              value={year}
              onValueChange={(v) => setYear(v ?? String(CURRENT_YEAR))}
            >
              <SelectTrigger
                aria-label='Pick a year'
                className='h-9! w-[100px] rounded-full border-[#E7E7E7] bg-[#F6F6F6] px-3 text-xs'
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TRANSACTION_VOLUME_YEAR_OPTIONS.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : !enabled ? (
        <EmptyState
          title='Pick a date'
          description='Select a date to view transaction volume for that day.'
        />
      ) : isLoading || !data ? (
        <LoadingState label='Loading transaction volume…' />
      ) : (
        <div
          className={cn(
            'grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-10',
            isFetching && 'pointer-events-none opacity-50 transition-opacity',
          )}
        >
          <div className='lg:border-r lg:border-[#EFEFEF] lg:pr-10'>
            <CategoryDonut
              categoryBreakdown={data.categoryBreakdown}
              totalAmount={data.totalAmount}
            />
          </div>
          <TopTransactionTypes typeBreakdown={data.typeBreakdown} />
        </div>
      )}
    </div>
  )
}
