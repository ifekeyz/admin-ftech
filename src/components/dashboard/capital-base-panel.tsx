import { useState } from 'react'
import { Landmark } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { useCapitalBase } from '@/hooks'
import { LoadingState, ErrorState } from '@/components/common'
import { CUSTOMER_SEGMENT_OPTIONS } from './dashboard.data'
import { SegmentToggle } from './segment-toggle'
import { IconTile } from './icon-tile'
import type { CustomerSegment } from '@/types/dashboard'

export function CapitalBasePanel() {
  const [segment, setSegment] = useState<CustomerSegment>('both')
  const { data, isLoading, isError, error, refetch } = useCapitalBase()

  const total = data ? data.personal + data.business : 0
  const value =
    segment === 'personal'
      ? data?.personal
      : segment === 'business'
        ? data?.business
        : total

  const personalShare = data && total > 0 ? (data.personal / total) * 100 : 0

  return (
    <div className='flex h-full flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <h2 className='text-lg font-bold text-foreground'>Capital Base</h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            Total customer capital held
          </p>
        </div>
        <IconTile className='bg-navy-700'>
          <Landmark className='size-5' />
        </IconTile>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading capital base…' />
      ) : (
        <div className='flex flex-1 flex-col justify-between gap-5'>
          <div>
            <SegmentToggle
              ariaLabel='Filter capital base by account type'
              value={segment}
              onChange={(value) => setSegment(value)}
              options={CUSTOMER_SEGMENT_OPTIONS}
            />
            <p className='mt-4 truncate text-[28px] leading-none font-bold text-foreground'>
              {formatCurrency(value, data.currency)}
            </p>
          </div>

          <div>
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
            <div className='mt-2.5 flex items-center justify-between text-xs text-muted-foreground'>
              <span className='flex items-center gap-1.5'>
                <span className='size-2 rounded-xs bg-navy-700' />
                Personal · {formatCurrency(data.personal, data.currency)}
              </span>
              <span className='flex items-center gap-1.5'>
                <span className='size-2 rounded-xs bg-brand-500' />
                Business · {formatCurrency(data.business, data.currency)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
