import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  ActionSuccessDialog,
  EmptyState,
  NoteDialog,
} from '@/components/common'
import type { WalletBalance } from '@/types/business'
import { PND_STATUS_LABELS, PND_STATUS_STYLES } from './business-labels.data'
import { PlacePndDialog } from './place-pnd-dialog'
import type { PlacePndValues } from './business.schemas'

interface BusinessWalletsGridProps {
  wallets: WalletBalance[]
}

export function BusinessWalletsGrid({ wallets }: BusinessWalletsGridProps) {
  const [activeWallet, setActiveWallet] = useState<WalletBalance | null>(null)
  const [modal, setModal] = useState<'place' | 'lift' | null>(null)
  const [success, setSuccess] = useState(false)

  if (wallets.length === 0) {
    return (
      <EmptyState
        title='No wallets found.'
        description='This business has no currency wallets yet.'
      />
    )
  }

  const handleManage = (wallet: WalletBalance) => {
    setActiveWallet(wallet)
    setModal(wallet.pndStatus === 'none' ? 'place' : 'lift')
  }

  const handlePlaceSubmit = (values: PlacePndValues) => {
    console.log('[pnd]', 'place', activeWallet?.currency, values)
    setModal(null)
    setSuccess(true)
  }

  const handleLiftSubmit = (reason: string) => {
    console.log('[pnd]', 'lift', activeWallet?.currency, reason)
    setModal(null)
    setSuccess(true)
  }

  return (
    <>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {wallets.map((wallet) => (
          <div
            key={wallet.currency}
            className='flex flex-col gap-3 rounded-[12px] border border-[#F1F1F1] bg-card p-5'
          >
            <div className='flex items-center justify-between'>
              <span className='text-lg font-bold text-foreground'>
                {wallet.currency}
              </span>
              <span
                className={cn(
                  'text-xs font-semibold',
                  PND_STATUS_STYLES[wallet.pndStatus],
                )}
              >
                {PND_STATUS_LABELS[wallet.pndStatus]}
              </span>
            </div>

            <dl className='flex flex-col gap-1.5 text-sm'>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Ledger balance</dt>
                <dd className='font-medium text-foreground'>
                  {wallet.ledgerBalance}
                </dd>
              </div>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Available balance</dt>
                <dd className='font-medium text-foreground'>
                  {wallet.availableBalance}
                </dd>
              </div>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Holds / lien</dt>
                <dd className='font-medium text-foreground'>
                  {wallet.holdsLien}
                </dd>
              </div>
              <div className='flex items-center justify-between'>
                <dt className='text-muted-foreground'>Last movement</dt>
                <dd className='text-muted-foreground'>{wallet.lastMovement}</dd>
              </div>
            </dl>

            <button
              type='button'
              onClick={() => handleManage(wallet)}
              className='mt-1 rounded-full border border-navy-700 bg-card py-2.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Manage
            </button>
          </div>
        ))}
      </div>

      {activeWallet && (
        <PlacePndDialog
          open={modal === 'place'}
          onOpenChange={(v) => !v && setModal(null)}
          currency={activeWallet.currency}
          onSubmit={handlePlaceSubmit}
        />
      )}

      <NoteDialog
        open={modal === 'lift'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Lift PND — ${activeWallet?.currency ?? ''}`}
        label='Reason for lifting PND:'
        confirmLabel='Submit for Approval'
        onSubmit={handleLiftSubmit}
      />

      <ActionSuccessDialog
        open={success}
        onOpenChange={setSuccess}
        title='Submitted for Approval'
        description='This PND request has been sent to a second approver and will take effect once approved.'
      />
    </>
  )
}
