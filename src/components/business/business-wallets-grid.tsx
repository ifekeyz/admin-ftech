import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  EmptyState,
  NoteDialog,
} from '@/components/common'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ManualTxnDialog, type ManualTxnValues } from '@/components/wallets'
import type { WalletAction, WalletBalance } from '@/types/business'
import {
  DESTRUCTIVE_WALLET_ACTIONS,
  PND_STATUS_LABELS,
  PND_STATUS_STYLES,
  WALLET_ACCOUNT_STATUS_LABELS,
  WALLET_ACCOUNT_STATUS_STYLES,
  WALLET_ACTION_LABELS,
  availableWalletActions,
} from './business-labels.data'
import { PlacePndDialog } from './place-pnd-dialog'
import type { PlacePndValues } from './business.schemas'

interface BusinessWalletsGridProps {
  wallets: WalletBalance[]
}

const MANUAL_TXN_TITLES: Partial<Record<WalletAction, string>> = {
  'place-hold': 'Place Lien / Hold',
  'manual-credit': 'Manual Credit',
  'manual-debit': 'Manual Debit',
}

export function BusinessWalletsGrid({
  wallets: initialWallets,
}: BusinessWalletsGridProps) {
  const [wallets, setWallets] = useState(initialWallets)
  const [activeWallet, setActiveWallet] = useState<WalletBalance | null>(null)
  const [modal, setModal] = useState<WalletAction | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  if (wallets.length === 0) {
    return (
      <EmptyState
        title='No wallets found.'
        description='This business has no currency wallets yet.'
      />
    )
  }

  const finishAction = (message: string) => {
    setModal(null)
    setSuccess(message)
  }

  const handleSelectAction = (wallet: WalletBalance, action: WalletAction) => {
    setActiveWallet(wallet)
    setModal(action)
  }

  const updateAccountStatus = (
    currency: string,
    status: WalletBalance['accountStatus'],
  ) => {
    setWallets((prev) =>
      prev.map((w) =>
        w.currency === currency ? { ...w, accountStatus: status } : w,
      ),
    )
  }

  const handlePlacePnd = (values: PlacePndValues) => {
    console.log('[wallet-action]', 'place-pnd', activeWallet?.currency, values)
    finishAction(
      'This PND request has been sent to a second approver and will take effect once approved.',
    )
  }

  const handleLiftPnd = (reason: string) => {
    console.log('[wallet-action]', 'lift-pnd', activeWallet?.currency, reason)
    finishAction(
      'This request to lift PND has been sent to a second approver and will take effect once approved.',
    )
  }

  const handleFreeze = (reason: string) => {
    console.log('[wallet-action]', 'freeze', activeWallet?.currency, reason)
    if (activeWallet) updateAccountStatus(activeWallet.currency, 'frozen')
    finishAction('This wallet has been frozen.')
  }

  const handleUnfreeze = () => {
    console.log('[wallet-action]', 'unfreeze', activeWallet?.currency)
    if (activeWallet) updateAccountStatus(activeWallet.currency, 'active')
    finishAction('This wallet has been unfrozen.')
  }

  const handleReleaseHold = () => {
    console.log('[wallet-action]', 'release-hold', activeWallet?.currency)
    finishAction(
      'This request to release the hold has been sent to a second approver and will take effect once approved.',
    )
  }

  const handleManualTxn = (values: ManualTxnValues) => {
    console.log('[wallet-action]', modal, activeWallet?.currency, values)
    finishAction('This request has been submitted and is awaiting approval.')
  }

  const handleCloseAccount = (reason: string) => {
    console.log(
      '[wallet-action]',
      'close-account',
      activeWallet?.currency,
      reason,
    )
    finishAction(
      'This request to close the account has been sent to a second approver and will take effect once approved.',
    )
  }

  return (
    <>
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {wallets.map((wallet) => {
          const actions = availableWalletActions(wallet)
          return (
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
                    WALLET_ACCOUNT_STATUS_STYLES[wallet.accountStatus],
                  )}
                >
                  {WALLET_ACCOUNT_STATUS_LABELS[wallet.accountStatus]}
                </span>
              </div>

              <span
                className={cn(
                  'w-fit text-xs font-semibold',
                  PND_STATUS_STYLES[wallet.pndStatus],
                )}
              >
                {PND_STATUS_LABELS[wallet.pndStatus]}
              </span>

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
                  <dd className='text-muted-foreground'>
                    {wallet.lastMovement}
                  </dd>
                </div>
              </dl>

              {actions.length === 0 ? (
                <p className='mt-1 rounded-[8px] bg-[#F6F6F6] px-3 py-2 text-center text-xs text-muted-foreground'>
                  This account is closed.
                </p>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger className='mt-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-navy-700 bg-card py-2.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                    Actions
                    <ChevronDown className='size-4' />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='end' className='min-w-[200px]'>
                    {actions.map((action) => (
                      <DropdownMenuItem
                        key={action}
                        onClick={() => handleSelectAction(wallet, action)}
                        className={cn(
                          'cursor-pointer px-3 py-2.5 text-sm',
                          DESTRUCTIVE_WALLET_ACTIONS.has(action) &&
                            'text-destructive',
                        )}
                      >
                        {WALLET_ACTION_LABELS[action]}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          )
        })}
      </div>

      <PlacePndDialog
        open={modal === 'place-pnd'}
        onOpenChange={(v) => !v && setModal(null)}
        currency={activeWallet?.currency ?? 'NGN'}
        onSubmit={handlePlacePnd}
      />

      <NoteDialog
        open={modal === 'lift-pnd'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Lift PND — ${activeWallet?.currency ?? ''}`}
        label='Reason for lifting PND:'
        confirmLabel='Submit for Approval'
        onSubmit={handleLiftPnd}
      />

      <NoteDialog
        open={modal === 'freeze'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Freeze Account — ${activeWallet?.currency ?? ''}`}
        label='Reason for freeze:'
        confirmLabel='Confirm Freeze'
        onSubmit={handleFreeze}
      />

      <ConfirmActionDialog
        open={modal === 'unfreeze'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Unfreeze Account — ${activeWallet?.currency ?? ''}`}
        description='This wallet will regain the ability to authorize debits immediately.'
        confirmLabel='Yes, Unfreeze'
        onConfirm={handleUnfreeze}
      />

      <ConfirmActionDialog
        open={modal === 'release-hold'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Release Lien / Hold — ${activeWallet?.currency ?? ''}`}
        description='This will submit a request to a second approver to release the current hold on this wallet.'
        confirmLabel='Submit for Approval'
        onConfirm={handleReleaseHold}
      />

      <ManualTxnDialog
        open={
          modal === 'place-hold' ||
          modal === 'manual-credit' ||
          modal === 'manual-debit'
        }
        onOpenChange={(v) => !v && setModal(null)}
        title={modal ? (MANUAL_TXN_TITLES[modal] ?? '') : ''}
        onSubmit={handleManualTxn}
      />

      <NoteDialog
        open={modal === 'close-account'}
        onOpenChange={(v) => !v && setModal(null)}
        title={`Close Account — ${activeWallet?.currency ?? ''}`}
        label='Reason for closing this account:'
        confirmLabel='Submit for Approval'
        destructive
        onSubmit={handleCloseAccount}
      />

      <ActionSuccessDialog
        open={success !== null}
        onOpenChange={(v) => !v && setSuccess(null)}
        title={
          success?.includes('approver')
            ? 'Submitted for Approval'
            : 'Action Applied'
        }
        description={success ?? ''}
      />
    </>
  )
}
