import { useState } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { type UserDetail } from './users.data'
import { type UpdateContactValues } from './users.schemas'
import { DetailSection } from './detail-section'
import { InfoCard } from './info-card'
import { LinkedDevices } from './linked-devices'
import { TransactionHistory } from './transaction-history'
import { AccountActions, type AccountAction } from './account-actions'
import { AccountLockedBanner } from './account-locked-banner'
import { UpdateContactDialog } from './update-contact-dialog'
import { ActionSuccessDialog } from './action-success-dialog'
import { ConfirmActionDialog } from './confirm-action-dialog'

interface UserDetailDrawerProps {
  user: UserDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface SuccessState {
  title: string
  description: string
}

interface ConfirmState {
  title: string
  description: string
  confirmLabel: string
  destructive?: boolean
  onConfirm: () => void
}

type ConfirmCopy = Omit<ConfirmState, 'onConfirm'>

const ACTION_CONFIRM: Record<
  Exclude<AccountAction, 'update-contact'>,
  ConfirmCopy
> = {
  suspend: {
    title: 'Suspend Account',
    description:
      'Are you sure you want to suspend this account? The user will lose access until it is reactivated.',
    confirmLabel: 'Suspend',
    destructive: true,
  },
  'soft-block': {
    title: 'Soft Block Account',
    description:
      'Are you sure you want to soft block this account? Outgoing activity will be restricted.',
    confirmLabel: 'Soft Block',
  },
  deactivate: {
    title: 'Deactivate Account',
    description:
      'Are you sure you want to deactivate this account? This action may be irreversible.',
    confirmLabel: 'Deactivate',
    destructive: true,
  },
  unlock: {
    title: 'Unlock Account',
    description: 'Are you sure you want to unlock this account?',
    confirmLabel: 'Unlock',
  },
  'revoke-devices': {
    title: 'Revoke Device Access',
    description:
      'Are you sure you want to revoke access for all linked devices? They will need to log in again.',
    confirmLabel: 'Revoke',
    destructive: true,
  },
}

const ACTION_SUCCESS: Record<
  Exclude<AccountAction, 'update-contact'>,
  SuccessState
> = {
  suspend: {
    title: 'Account Suspended',
    description: 'This account has been suspended successfully.',
  },
  'soft-block': {
    title: 'Account Soft Blocked',
    description: 'This account has been soft blocked successfully.',
  },
  deactivate: {
    title: 'Account Deactivated',
    description: 'This account has been deactivated successfully.',
  },
  unlock: {
    title: 'Account Unlocked',
    description: 'This account has been unlocked successfully.',
  },
  'revoke-devices': {
    title: 'Device Access Revoked',
    description: 'Access for all linked devices has been revoked.',
  },
}

export function UserDetailDrawer({
  user,
  open,
  onOpenChange,
}: UserDetailDrawerProps) {
  const [contactOpen, setContactOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmState | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const runConfirmed = (state: ConfirmState) => {
    setConfirm({
      ...state,
      onConfirm: () => {
        setConfirm(null)
        state.onConfirm()
      },
    })
  }

  const handleAction = (action: AccountAction) => {
    if (action === 'update-contact') {
      setContactOpen(true)
      return
    }
    runConfirmed({
      ...ACTION_CONFIRM[action],
      onConfirm: () => {
        console.log('[user-action]', action, user?.id)
        setSuccess(ACTION_SUCCESS[action])
      },
    })
  }

  const handleUnlock = () => handleAction('unlock')

  const handleRevokeDevice = (deviceId: string) => {
    runConfirmed({
      title: 'Revoke Device Access',
      description:
        'Are you sure you want to revoke access for this device? It will need to log in again.',
      confirmLabel: 'Revoke',
      destructive: true,
      onConfirm: () => {
        console.log('[user-action]', 'revoke-device', deviceId)
        setSuccess({
          title: 'Device Access Revoked',
          description: 'Access for this device has been revoked successfully.',
        })
      },
    })
  }

  const handleUpdateContact = (values: UpdateContactValues) => {
    console.log('[user-action]', 'update-contact', user?.id, values)
    setContactOpen(false)
    setSuccess({
      title: 'Contact Info Updated',
      description: "The account's contact details have been updated.",
    })
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side='right'
          showCloseButton={false}
          className='w-full gap-0 p-0 sm:max-w-[483px]!'
        >
          <SheetTitle className='sr-only'>
            {user ? `${user.name} details` : 'User details'}
          </SheetTitle>

          {user && (
            <div className='flex h-full flex-col overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-center justify-between gap-4'>
                <div className='flex items-center gap-4'>
                  <span className='grid size-11 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-bold text-black'>
                    {user.initials}
                  </span>
                  <h2 className='text-xl sm:text-2xl font-bold text-foreground'>
                    {user.name}
                  </h2>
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

              <div className='mt-6 flex flex-col gap-6'>
                {user.locked && <AccountLockedBanner onUnlock={handleUnlock} />}

                <DetailSection title='Personal Information'>
                  <InfoCard
                    rows={[
                      { label: 'Email:', value: user.personal.email },
                      { label: 'Phone:', value: user.personal.phone },
                      { label: 'BVN:', value: user.personal.bvn },
                      { label: 'NIN:', value: user.personal.nin },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='KYC Status'>
                  <InfoCard
                    rows={[
                      {
                        label: 'Status:',
                        value: user.kyc.status,
                        valueClassName:
                          user.kyc.status === 'Verified'
                            ? 'text-[#2F9E44]'
                            : user.kyc.status === 'Rejected'
                            ? 'text-[#E03131]'
                            : 'text-[#E08A3C]',
                      },
                      { label: 'Tier:', value: user.kyc.tier },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Wallet Balance'>
                  <InfoCard
                    rows={[
                      {
                        label: 'Available Balance:',
                        value: user.wallet.available,
                      },
                      { label: 'Ledger Balance:', value: user.wallet.ledger },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Linked Devices'>
                  <LinkedDevices
                    devices={user.devices}
                    onRevoke={(device) => handleRevokeDevice(device.id)}
                  />
                </DetailSection>

                <DetailSection title='Transaction History'>
                  <TransactionHistory transactions={user.transactions} />
                </DetailSection>

                <DetailSection title='Account Actions'>
                  <AccountActions onAction={handleAction} />
                </DetailSection>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <UpdateContactDialog
        open={contactOpen}
        onOpenChange={setContactOpen}
        onSubmit={handleUpdateContact}
        onSendOtp={(email) => console.log('[user-action]', 'send-otp', email)}
      />

      <ConfirmActionDialog
        open={confirm !== null}
        onOpenChange={(value) => !value && setConfirm(null)}
        title={confirm?.title ?? ''}
        description={confirm?.description ?? ''}
        confirmLabel={confirm?.confirmLabel ?? 'Confirm'}
        destructive={confirm?.destructive}
        onConfirm={() => confirm?.onConfirm()}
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
