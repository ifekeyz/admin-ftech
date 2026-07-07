import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { KycBadge, tierLabel } from '@/components/users'
import type { BusinessDetail } from '@/types/business'
import { REG_TYPE_LABELS } from './business-labels.data'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessRiskText } from './business-risk-text'

interface Business360HeaderProps {
  business: BusinessDetail
}

export function Business360Header({ business }: Business360HeaderProps) {
  const navigate = useNavigate()

  const tiles = [
    { label: 'Reg type', value: REG_TYPE_LABELS[business.regType] },
    { label: 'Wallets held', value: business.wallets.length },
    { label: 'Onboarded', value: business.details.onboardedAt },
  ]

  return (
    <div className='rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='mb-5 flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back
        </button>
        <span className='text-muted-foreground'>/</span>
        <span className='text-sm font-semibold text-foreground'>
          {business.businessName}
        </span>
      </div>

      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div>
          <h2 className='text-2xl font-bold text-foreground'>
            {business.businessName}
          </h2>
          <p className='mt-0.5 text-sm text-muted-foreground'>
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
      </div>

      <div className='mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3'>
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'
          >
            <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
              {tile.label}
            </span>
            <span className='text-lg font-bold text-foreground'>
              {tile.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
