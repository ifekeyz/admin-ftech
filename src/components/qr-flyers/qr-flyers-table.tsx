import { cn } from '@/lib/utils'
import { EmptyState } from '@/components/common'
import type { WalletAccountEntry } from '@/types/wallet'
import { QrFlyerRow } from './qr-flyer-row'

interface QrFlyersTableProps {
  accounts: WalletAccountEntry[]
  className?: string
}

const HEADERS = [
  'Business / Account',
  'Account Number',
  'Balance',
  'Created',
  'Status',
  'Flyer',
]

export function QrFlyersTable({ accounts, className }: QrFlyersTableProps) {
  if (accounts.length === 0) {
    return (
      <EmptyState
        title='No accounts found.'
        description='Try a different search term.'
      />
    )
  }

  return (
    <div className={cn('overflow-x-auto rounded-[12px] bg-card', className)}>
      <table className='w-full min-w-215 border-collapse text-sm'>
        <thead>
          <tr className='bg-brand-100 text-left text-foreground'>
            {HEADERS.map((h, i) => (
              <th
                key={h}
                className={cn(
                  'px-4 py-4 font-bold whitespace-nowrap',
                  i === 0 && 'rounded-l-[8px]',
                  i === HEADERS.length - 1 && 'rounded-r-[8px]',
                )}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <QrFlyerRow key={account._id} account={account} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
