import { UserCheck } from 'lucide-react'
import { useCustomerActivity } from '@/hooks'
import { LoadingState, ErrorState } from '@/components/common'
import { IconTile } from './icon-tile'

export function CustomerActivityPanel() {
  const { data, isLoading, isError, error, refetch } = useCustomerActivity()

  const total = data ? data.activeCount + data.inactiveCount : 0
  const activeShare = data && total > 0 ? (data.activeCount / total) * 100 : 0

  return (
    <div className='flex h-full flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <h2 className='text-lg font-bold text-foreground'>
            Customer Activity
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            {data ? `Transacted in ${data.monthLabel}` : 'This month'}
          </p>
        </div>
        <IconTile className='bg-navy-700'>
          <UserCheck className='size-5' />
        </IconTile>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading customer activity…' />
      ) : (
        <div className='flex flex-1 flex-col justify-between gap-5'>
          <div className='flex items-end gap-6'>
            <div>
              <p className='text-[28px] leading-none font-bold text-foreground'>
                {data.activeCount.toLocaleString()}
              </p>
              <p className='mt-1.5 text-xs text-muted-foreground'>Active</p>
            </div>
            <div>
              <p className='text-[28px] leading-none font-bold text-foreground'>
                {data.inactiveCount.toLocaleString()}
              </p>
              <p className='mt-1.5 text-xs text-muted-foreground'>Inactive</p>
            </div>
          </div>

          <div>
            <div className='flex h-2 overflow-hidden rounded-full bg-muted'>
              <div
                className='h-full bg-brand-500'
                style={{ width: `${activeShare}%` }}
              />
              <div
                className='h-full bg-[#D2D2D2]'
                style={{ width: `${100 - activeShare}%` }}
              />
            </div>
            <p className='mt-2.5 text-xs text-muted-foreground'>
              {activeShare.toFixed(1)}% of customers transacted this month
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
