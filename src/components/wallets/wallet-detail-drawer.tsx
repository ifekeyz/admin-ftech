import { useState } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import {
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { cn } from '@/lib/utils'
import { type WalletDetail, type WalletStatus } from './wallets.data'
import {
  type FreezeWalletValues,
  type ManualTxnValues,
} from './wallets.schemas'
import { WalletTransactionHistory } from './wallet-transaction-history'
import { FreezeWalletDialog } from './freeze-wallet-dialog'
import { UnfreezeWalletDialog } from './unfreeze-wallet-dialog'
import { ManualTxnDialog } from './manual-txn-dialog'

interface WalletDetailDrawerProps {
  wallet: WalletDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ActiveModal = 'freeze' | 'unfreeze' | 'credit' | 'debit' | null

interface SuccessState {
  title: string
  description: string
}

export function WalletDetailDrawer({
  wallet,
  open,
  onOpenChange,
}: WalletDetailDrawerProps) {
  const [status, setStatus] = useState<WalletStatus>(wallet?.status ?? 'Active')
  const [trackedId, setTrackedId] = useState(wallet?.id)
  const [modal, setModal] = useState<ActiveModal>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  if (wallet && wallet.id !== trackedId) {
    setTrackedId(wallet.id)
    setStatus(wallet.status)
  }

  const handleFreeze = (values: FreezeWalletValues) => {
    console.log('[wallet-action]', 'freeze', wallet?.id, values)
    setStatus('Frozen')
    setModal(null)
    setSuccess({
      title: 'Wallet Frozen',
      description: 'This wallet has been frozen successfully.',
    })
  }

  const handleUnfreeze = () => {
    console.log('[wallet-action]', 'unfreeze', wallet?.id)
    setStatus('Active')
    setModal(null)
    setSuccess({
      title: 'Wallet Unfrozen',
      description: 'This wallet has been unfrozen successfully.',
    })
  }

  const handleManualTxn = (
    kind: 'credit' | 'debit',
    values: ManualTxnValues
  ) => {
    console.log('[wallet-action]', kind, wallet?.id, values)
    setModal(null)
    setSuccess({
      title:
        kind === 'credit'
          ? 'Manual Credit Submitted'
          : 'Manual Debit Submitted',
      description: 'The request has been submitted and is awaiting approval.',
    })
  }

  const frozen = status === 'Frozen'

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side='right'
          showCloseButton={false}
          className='w-full gap-0 p-0 sm:max-w-[483px]!'
        >
          <SheetTitle className='sr-only'>
            {wallet ? `${wallet.name} wallet` : 'Wallet details'}
          </SheetTitle>

          {wallet && (
            <div className='flex h-full flex-col'>
              <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
                <header className='flex items-start justify-between gap-4'>
                  <div>
                    <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                      Wallet — {wallet.name}
                    </h2>
                    <p className='mt-1 text-sm text-muted-foreground'>
                      User ID: {wallet.userId}
                    </p>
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
                  <DetailSection title='Balance Summary'>
                    <InfoCard
                      rows={[
                        {
                          label: 'Available Balance:',
                          value: wallet.available,
                        },
                        { label: 'Ledger Balance:', value: wallet.ledger },
                        {
                          label: 'Status:',
                          value: status,
                          valueClassName: frozen
                            ? 'text-[#E03131]'
                            : 'text-[#2F9E44]',
                        },
                      ]}
                    />
                  </DetailSection>

                  <DetailSection title='Wallet Transaction History'>
                    <WalletTransactionHistory
                      transactions={wallet.transactions}
                    />
                  </DetailSection>
                </div>
              </div>

              <footer className='flex flex-col gap-4 border-t border-[#F1F1F1] p-6'>
                <div className='grid grid-cols-2 gap-4'>
                  <button
                    type='button'
                    onClick={() => setModal(frozen ? 'unfreeze' : 'freeze')}
                    className={cn(
                      'rounded-full border bg-card py-3.5 text-sm font-semibold outline-none transition-colors hover:bg-muted focus-visible:ring-2',
                      frozen
                        ? 'border-navy-700 text-navy-700 focus-visible:ring-navy-700/40'
                        : 'border-destructive text-destructive focus-visible:ring-destructive/40'
                    )}
                  >
                    {frozen ? 'Unfreeze Wallet' : 'Freeze Wallet'}
                  </button>
                  <button
                    type='button'
                    onClick={() => setModal('credit')}
                    className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Manual Credit
                  </button>
                </div>
                <button
                  type='button'
                  onClick={() => setModal('debit')}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Manual Debit
                </button>
              </footer>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <FreezeWalletDialog
        open={modal === 'freeze'}
        onOpenChange={(value) => !value && setModal(null)}
        onConfirm={handleFreeze}
      />

      <UnfreezeWalletDialog
        open={modal === 'unfreeze'}
        onOpenChange={(value) => !value && setModal(null)}
        onConfirm={handleUnfreeze}
      />

      <ManualTxnDialog
        open={modal === 'credit'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Manual Credit'
        onSubmit={(values) => handleManualTxn('credit', values)}
      />

      <ManualTxnDialog
        open={modal === 'debit'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Manual Debit'
        onSubmit={(values) => handleManualTxn('debit', values)}
      />

      <ActionSuccessDialog
        open={success !== null}
        onOpenChange={(value) => !value && setSuccess(null)}
        title={success?.title ?? ''}
        description={success?.description ?? ''}
      />
    </>
  )
}
