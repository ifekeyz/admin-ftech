import { cn, formatCurrency } from '@/lib/utils'
import { LoadingState, ErrorState, EmptyState } from '@/components/common'
import {
  accountStatusLabel,
  isFundable,
  DownloadAccountQrButton,
} from '@/components/wallets'
import type { WalletAccountEntry } from '@/types/wallet'

interface UserWalletTabProps {
  accounts: WalletAccountEntry[] | null | undefined
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  onRetry?: () => void
  onFund: () => void
  onTogglePnd?: (account: WalletAccountEntry) => void
}

export function UserWalletTab({
  accounts,
  isLoading = false,
  isError = false,
  error,
  onRetry,
  onFund,
  onTogglePnd,
}: UserWalletTabProps) {
  if (isError) {
    return <ErrorState error={error} onRetry={onRetry} />
  }

  if (isLoading) {
    return <LoadingState label='Loading wallet…' />
  }

  if (!accounts || accounts.length === 0) {
    return (
      <EmptyState
        title='No wallet found.'
        description='This user has no virtual accounts on record for this email.'
      />
    )
  }

  const sorted = [...accounts].sort((a) => (a.currency === 'NGN' ? -1 : 1))

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
      {sorted.map((account) => {
        const isNgn = account.currency === 'NGN'
        const fundable = isNgn && isFundable(account)
        const status = accountStatusLabel(account)
        const healthy = isFundable(account)

        return (
          <div
            key={account._id}
            className={cn(
              'relative flex h-full flex-col gap-3 rounded-[12px] border bg-card p-5',
              isNgn ? 'border-brand-500' : 'border-[#F1F1F1]',
            )}
          >
            {isNgn && <DownloadAccountQrButton account={account} />}

            <div className='flex items-center justify-between gap-2 pr-9'>
              <div className='flex items-center gap-2'>
                <span className='text-lg font-bold text-foreground'>
                  {account.currency}
                </span>
                {isNgn && (
                  <span className='rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700'>
                    Fundable
                  </span>
                )}
              </div>

              <div className='flex items-center gap-2'>
                {isNgn && onTogglePnd && (
                  <button
                    type='button'
                    onClick={() => onTogglePnd(account)}
                    className={cn(
                      'rounded-full border px-2.5 py-1.5 text-[10px] font-semibold transition-colors',
                      account.isBlocked
                        ? 'border-red-600 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white'
                        : 'border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white',
                    )}
                  >
                    {account.isBlocked ? 'Deactivate PND' : 'Activate PND'}
                  </button>
                )}
                <span
                  className={cn(
                    'text-xs font-semibold',
                    healthy ? 'text-[#2F9E44]' : 'text-destructive',
                  )}
                >
                  {status}
                </span>
              </div>
            </div>

            <div>
              <p className='text-2xl font-bold text-foreground'>
                {formatCurrency(account.accountBalance, account.currency)}
              </p>
              <p className='text-xs text-muted-foreground'>Available balance</p>
            </div>

            <dl className='flex flex-col gap-1.5 text-sm'>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Held balance</dt>
                <dd className='font-medium text-foreground'>
                  {formatCurrency(account.heldBalance, account.currency)}
                </dd>
              </div>
              <div className='flex items-center justify-between gap-4'>
                <dt className='shrink-0 text-muted-foreground'>Account name</dt>
                <dd className='truncate font-medium text-foreground'>
                  {account.accountName}
                </dd>
              </div>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Account number</dt>
                <dd className='font-medium text-foreground'>
                  {account.accountNumber}
                </dd>
              </div>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Bank</dt>
                <dd className='font-medium text-foreground'>
                  {account.bankName}
                </dd>
              </div>
            </dl>

            {isNgn && (
              <div className='mt-auto flex flex-col gap-2 pt-1'>
                {!fundable && (
                  <p className='text-xs text-destructive'>
                    Can't fund this account while it's {status.toLowerCase()}.
                  </p>
                )}
                <button
                  type='button'
                  onClick={onFund}
                  disabled={!fundable}
                  className={cn(
                    'w-full rounded-full py-2.5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2',
                    fundable
                      ? 'bg-navy-700 text-white hover:bg-navy-600 focus-visible:ring-navy-700/40'
                      : 'cursor-not-allowed bg-muted text-muted-foreground focus-visible:ring-transparent',
                  )}
                >
                  Fund {account.currency} Wallet
                </button>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
