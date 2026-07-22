import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  DetailDrawer,
  DetailSection,
  ErrorState,
  InfoCard,
  LoadingState,
} from '@/components/common'
import { KycBadge } from '@/components/users'
import { useBusinessUser } from '@/hooks'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessOverviewTab } from './business-overview-tab'
import { mapToBusinessDetail } from './business.mappers'

interface BusinessSummaryDrawerProps {
  businessId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BusinessSummaryDrawer({
  businessId,
  open,
  onOpenChange,
}: BusinessSummaryDrawerProps) {
  const navigate = useNavigate()
  const query = useBusinessUser(businessId)
  const business = useMemo(
    () => (query.data ? mapToBusinessDetail(query.data) : null),
    [query.data],
  )

  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={business ? business.name : 'Business details'}
    >
      {query.isError ? (
        <div className='p-6'>
          <ErrorState error={query.error} onRetry={() => query.refetch()} />
        </div>
      ) : query.isLoading || !business ? (
        <div className='p-6'>
          <LoadingState label='Loading business…' />
        </div>
      ) : (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {business.name}
                </h2>
                <p className='mt-1 text-sm text-muted-foreground'>
                  {business.email}
                </p>
                <div className='mt-2 flex flex-wrap items-center gap-2'>
                  <BusinessStatusBadge active={business.active} />
                  <KycBadge tier={business.kyc.tier} />
                </div>
              </div>
              <button
                type='button'
                onClick={() => onOpenChange(false)}
                aria-label='Close'
                className='grid shrink-0 place-items-center rounded-full text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
              >
                <span className='size-7'>
                  <CloseIcon />
                </span>
              </button>
            </header>

            <div className='mt-7 flex flex-col gap-7'>
              <DetailSection title='Overview'>
                <BusinessOverviewTab business={business} />
              </DetailSection>

              <DetailSection title='Wallet'>
                <InfoCard
                  rows={[
                    { label: 'NGN balance:', value: business.ngnBalance },
                  ]}
                />
              </DetailSection>
            </div>
          </div>

          <footer className='border-t border-[#F1F1F1] p-6'>
            <button
              type='button'
              onClick={() => navigate(`/users/business/${business.id}`)}
              className='w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              View full business profile
            </button>
          </footer>
        </div>
      )}
    </DetailDrawer>
  )
}
