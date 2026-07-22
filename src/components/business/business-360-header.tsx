import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AccountStatusChips, KycBadge } from '@/components/users'
import { BusinessStatusBadge } from './business-status-badge'
import type { BusinessDetail } from './business.mappers'

interface Business360HeaderProps {
  business: BusinessDetail
}

export function Business360Header({ business }: Business360HeaderProps) {
  const navigate = useNavigate()

  const tiles = [
    { label: 'KYC tier', value: business.kyc.tier },
    { label: 'Wallet balance', value: business.ngnBalance },
    { label: 'Onboarded', value: business.business.createdAt },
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
          {business.name}
        </span>
      </div>

      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div>
          <h2 className='text-2xl font-bold text-foreground'>
            {business.name}
          </h2>
          <p className='mt-0.5 text-sm text-muted-foreground'>
            {business.email}
          </p>
          <div className='mt-2 flex flex-wrap items-center gap-2'>
            <span className='inline-flex items-center rounded-full bg-navy-700/10 px-2.5 py-0.5 text-xs font-semibold text-navy-700'>
              Business Account
            </span>
            <BusinessStatusBadge active={business.active} />
            <KycBadge tier={business.kyc.tier} />
            <AccountStatusChips
              status={business.status}
              pndBlocked={business.pndBlocked}
            />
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
