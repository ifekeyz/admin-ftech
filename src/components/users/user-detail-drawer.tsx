import { useNavigate } from 'react-router-dom'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { getInitials } from '@/lib/utils'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  LoadingState,
  ErrorState,
} from '@/components/common'
import { type UserDetail } from './users.data'
import { AccountStatusChips } from './account-status-chips'
import { KycBadge } from './kyc-badge'

interface UserDetailDrawerProps {
  user: UserDetail | null
  name: string
  open: boolean
  onOpenChange: (open: boolean) => void
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  onRetry?: () => void
}

export function UserDetailDrawer({
  user,
  name,
  open,
  onOpenChange,
  isLoading = false,
  isError = false,
  error,
  onRetry,
}: UserDetailDrawerProps) {
  const navigate = useNavigate()
  const initials = getInitials(user?.name ?? name)

  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={name ? `${name} details` : 'User details'}
    >
      <div className='flex h-full flex-col'>
        <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
          <header className='flex items-center justify-between gap-4'>
            <div className='flex min-w-0 items-center gap-4'>
              <span className='grid size-11 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-bold text-black'>
                {initials}
              </span>
              <div className='min-w-0'>
                <h2 className='truncate text-xl font-bold text-foreground sm:text-2xl'>
                  {user?.name ?? name}
                </h2>
                {user && (
                  <div className='mt-2 flex flex-wrap items-center gap-2'>
                    <KycBadge tier={user.kyc.tier} />
                    <AccountStatusChips
                      status={user.status}
                      pndBlocked={user.pndBlocked}
                    />
                  </div>
                )}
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

          {isError ? (
            <ErrorState error={error} onRetry={onRetry} className='mt-10' />
          ) : isLoading || !user ? (
            <LoadingState label='Loading user…' className='mt-10' />
          ) : (
            <div className='mt-7 flex flex-col gap-7'>
              <DetailSection title='Overview'>
                <InfoCard
                  rows={[
                    { label: 'Email:', value: user.personal.email },
                    { label: 'Phone:', value: user.personal.phone },
                    { label: 'BVN:', value: user.personal.bvn },
                    { label: 'NIN:', value: user.personal.nin },
                    { label: 'Tier:', value: user.kyc.tier },
                    { label: 'Linked devices:', value: user.devices.length },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Wallet'>
                <InfoCard
                  rows={[
                    {
                      label: 'Available Balance:',
                      value: user.wallet.available,
                    },
                    {
                      label: 'Account Name:',
                      value: user.wallet.accountName,
                    },
                    {
                      label: 'Account Number:',
                      value: user.wallet.accountNumber,
                    },
                    { label: 'Bank:', value: user.wallet.bankName },
                  ]}
                />
              </DetailSection>
            </div>
          )}
        </div>

        <footer className='border-t border-[#F1F1F1] p-6'>
          <button
            type='button'
            disabled={!user}
            onClick={() => {
              if (!user) return
              onOpenChange(false)
              navigate(`/users/${user.id}`)
            }}
            className='w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-50'
          >
            View full profile
          </button>
        </footer>
      </div>
    </DetailDrawer>
  )
}
