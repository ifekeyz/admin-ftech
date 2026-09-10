import { useMemo, useState } from 'react'
import { format } from 'date-fns'
import { cn, formatCurrency } from '@/lib/utils'
import { fromDateMatchers, toDateMatchers } from '@/lib/date-range'
import { useCurrencyVolume } from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  DatePicker,
} from '@/components/common'

function toApiDate(date?: Date) {
  return date ? format(date, 'yyyy-MM-dd') : undefined
}

export function CurrencyVolumePanel() {
  const [fromDate, setFromDate] = useState<Date>()
  const [toDate, setToDate] = useState<Date>()

  const params = useMemo(
    () => ({ fromDate: toApiDate(fromDate), toDate: toApiDate(toDate) }),
    [fromDate, toDate],
  )
  const { data, isLoading, isFetching, isError, error, refetch } =
    useCurrencyVolume(params)

  const hasDateFilter = Boolean(fromDate || toDate)
  const rows = data ?? []

  return (
    <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            Currency Volume
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            Currency conversion activity per currency
            {hasDateFilter ? ' for the selected dates' : ', all time'}
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-2'>
          <DatePicker
            value={fromDate}
            onChange={setFromDate}
            placeholder='From'
            ariaLabel='Currency volume start date'
            className='h-9! w-36 text-xs'
            disabled={fromDateMatchers(toDate)}
          />
          <DatePicker
            value={toDate}
            onChange={setToDate}
            placeholder='To'
            ariaLabel='Currency volume end date'
            className='h-9! w-36 text-xs'
            disabled={toDateMatchers(fromDate)}
          />
          {hasDateFilter && (
            <button
              type='button'
              onClick={() => {
                setFromDate(undefined)
                setToDate(undefined)
              }}
              className='text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground'
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading currency volume…' />
      ) : rows.length === 0 ? (
        <EmptyState
          title='No currency volume'
          description={
            hasDateFilter
              ? 'No buy/sell activity in this date range.'
              : 'No currency buy/sell activity recorded yet.'
          }
        />
      ) : (
        <div
          className={cn(
            'overflow-x-auto transition-opacity',
            isFetching && 'pointer-events-none opacity-50',
          )}
        >
          <table className='w-full min-w-[680px] border-collapse text-sm'>
            <thead>
              <tr className='bg-brand-100 text-left text-foreground'>
                <th className='rounded-l-[8px] px-4 py-3 font-bold'>Currency</th>
                <th className='px-4 py-3 font-bold whitespace-nowrap'>
                  Conversions
                </th>
                <th className='px-4 py-3 font-bold whitespace-nowrap'>Inflow</th>
                <th className='px-4 py-3 font-bold whitespace-nowrap'>Outflow</th>
                <th className='px-4 py-3 font-bold whitespace-nowrap'>
                  Currency volume
                </th>
                <th className='rounded-r-[8px] px-4 py-3 font-bold whitespace-nowrap'>
                  Naira value
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((entry) => (
                <tr
                  key={entry.currency}
                  className='border-b border-[#F1F1F1] last:border-0'
                >
                  <td className='px-4 py-3'>
                    <span className='inline-grid min-w-9 place-items-center rounded-full bg-muted px-2 py-1 text-xs font-bold text-foreground'>
                      {entry.currency}
                    </span>
                  </td>
                  <td className='px-4 py-3 tabular-nums'>
                    {entry.totalTransactions.toLocaleString()}
                  </td>
                  <td className='px-4 py-3 tabular-nums'>
                    {entry.buyCount.toLocaleString()}
                  </td>
                  <td className='px-4 py-3 tabular-nums'>
                    {entry.sellCount.toLocaleString()}
                  </td>
                  <td className='px-4 py-3 font-medium tabular-nums'>
                    {formatCurrency(entry.totalForeignVolume, entry.currency)}
                  </td>
                  <td className='px-4 py-3 font-medium tabular-nums'>
                    {formatCurrency(entry.totalNgnVolume, 'NGN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
