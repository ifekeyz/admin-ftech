import { Scale } from 'lucide-react'
import { formatNaira } from '@/lib/utils'
import { useTodayVolume } from '@/hooks'
import { LoadingState, ErrorState } from '@/components/common'
import { DASHBOARD_INSIGHTS_POLL_INTERVAL_MS } from '@/lib/constants'
import { IconTile } from './icon-tile'
import type { TodayVolumeSegment } from '@/types/dashboard'

interface SegmentColumnProps {
  label: string
  data: TodayVolumeSegment
  swatchClassName: string
  align?: 'left' | 'right'
}

function SegmentColumn({
  label,
  data,
  swatchClassName,
  align = 'left',
}: SegmentColumnProps) {
  return (
    <div className={align === 'right' ? 'text-right' : undefined}>
      <p
        className={
          'flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wide' +
          (align === 'right' ? ' justify-end' : '')
        }
      >
        <span className={`size-2 rounded-xs ${swatchClassName}`} />
        {label}
      </p>
      <p className='mt-2 truncate text-2xl leading-none font-bold text-foreground'>
        {formatNaira(data.amount)}
      </p>
      <p className='mt-1.5 text-xs text-muted-foreground'>
        {data.count.toLocaleString()} transactions today
      </p>
    </div>
  )
}

export function VolumeComparisonPanel() {
  const { data, isLoading, isError, error, refetch } = useTodayVolume({
    refetchInterval: DASHBOARD_INSIGHTS_POLL_INTERVAL_MS,
  })

  const total = data ? data.personal.amount + data.business.amount : 0
  const personalShare =
    data && total > 0 ? (data.personal.amount / total) * 100 : 0

  return (
    <div className='flex h-full flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <h2 className='text-lg font-bold text-foreground'>
            Personal vs Business Volume
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            Daily transaction volume and value by account type
          </p>
        </div>
        <IconTile className='bg-navy-700'>
          <Scale className='size-5' />
        </IconTile>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading volume comparison…' />
      ) : (
        <div className='flex flex-1 flex-col justify-between gap-5'>
          <div className='grid grid-cols-2 gap-4'>
            <SegmentColumn
              label='Personal'
              data={data.personal}
              swatchClassName='bg-navy-700'
            />
            <SegmentColumn
              label='Business'
              data={data.business}
              swatchClassName='bg-brand-500'
              align='right'
            />
          </div>

          <div className='flex h-2 overflow-hidden rounded-full bg-muted'>
            <div
              className='h-full bg-navy-700'
              style={{ width: `${personalShare}%` }}
            />
            <div
              className='h-full bg-brand-500'
              style={{ width: `${100 - personalShare}%` }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
