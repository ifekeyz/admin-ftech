import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AccountStatusChips } from './account-status-chips'
import { KycBadge } from './kyc-badge'
import type { UserDetail } from './users.data'

interface User360HeaderProps {
  user: UserDetail
}

export function User360Header({ user }: User360HeaderProps) {
  const navigate = useNavigate()

  const tiles = [
    { label: 'KYC tier', value: user.kyc.tier },
    { label: 'Wallet balance', value: user.wallet.available },
    { label: 'Joined', value: user.personal.createdAt },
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
          {user.name}
        </span>
      </div>

      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div className='flex min-w-0 items-center gap-4'>
          <span className='grid size-14 shrink-0 place-items-center rounded-full bg-brand-500 text-lg font-bold text-black'>
            {user.initials}
          </span>
          <div className='min-w-0'>
            <h2 className='truncate text-2xl font-bold text-foreground'>
              {user.name}
            </h2>
            <p className='mt-0.5 truncate text-sm text-muted-foreground'>
              {user.personal.email}
            </p>
            <div className='mt-2 flex flex-wrap items-center gap-2'>
              <KycBadge tier={user.kyc.tier} />
              <AccountStatusChips
                status={user.status}
                pndBlocked={user.pndBlocked}
              />
            </div>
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
