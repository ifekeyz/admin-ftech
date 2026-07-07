import { useNavigate } from 'react-router-dom'
import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import { KycBadge, tierLabel } from '@/components/users'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { BusinessDetail } from '@/types/business'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessRiskText } from './business-risk-text'
import { BusinessOverviewTab } from './business-overview-tab'

interface BusinessSummaryDrawerProps {
  business: BusinessDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BusinessSummaryDrawer({
  business,
  open,
  onOpenChange,
}: BusinessSummaryDrawerProps) {
  const navigate = useNavigate()

  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={business ? business.businessName : 'Business details'}
    >
      {business && (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {business.businessName}
                </h2>
                <p className='mt-1 text-sm text-muted-foreground'>
                  Account: {business.accountNumber}
                </p>
                <div className='mt-2 flex flex-wrap items-center gap-2'>
                  <BusinessStatusBadge status={business.status} />
                  <KycBadge tier={tierLabel(business.kycStage)} />
                  <span className='text-xs text-muted-foreground'>
                    Risk: <BusinessRiskText level={business.risk} className='ml-1' />
                  </span>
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
                <BusinessOverviewTab details={business.details} />
              </DetailSection>

              <DetailSection title='Wallets held'>
                <InfoCard
                  rows={
                    business.wallets.length > 0
                      ? business.wallets.map((w) => ({
                          label: `${w.currency}:`,
                          value: `${w.availableBalance} available`,
                        }))
                      : [{ label: 'Wallets:', value: 'None' }]
                  }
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
