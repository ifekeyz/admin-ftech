import { useState } from 'react'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { getInitials } from '@/lib/utils'
import { useRevokeAccess, useRevokeDevice, useEnablePnd } from '@/hooks'
import type { RevokeAccess } from '@/types/user'
import { type UserDetail } from './users.data'
import { type UpdateContactValues } from './users.schemas'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  LoadingState,
  ErrorState,
  InlineError,
  ActionSuccessDialog,
} from '@/components/common'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { LinkedDevices } from './linked-devices'
import { TransactionHistory } from './transaction-history'
import { AccountActionsGrid } from './account-actions-grid'
import type { AccountAction } from './account-actions.data'
import { AccountLockedBanner } from './account-locked-banner'
import { AccountStatusChips } from './account-status-chips'
import { KycPhotoReveal } from './kyc-photo-reveal'
import { UpdateContactDialog } from './update-contact-dialog'
import { ConfirmActionDialog } from './confirm-action-dialog'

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

const REVOKE_ACCESS_MAP: Record<
  'suspend' | 'soft-block' | 'deactivate' | 'unlock',
  RevokeAccess
> = {
  suspend: 'suspend',
  'soft-block': 'soft-block',
  deactivate: 'full-block',
  unlock: 'none',
}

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
      'Are you sure you want to deactivate this account? This applies a full block on the account.',
    confirmLabel: 'Deactivate',
    destructive: true,
  },
  unlock: {
    title: 'Unlock Account',
    description:
      'Are you sure you want to unlock this account? This clears any access restriction.',
    confirmLabel: 'Unlock',
  },
  'enable-pnd': {
    title: 'Enable PND',
    description:
      'Are you sure you want to block this account from transactions? This applies a Post-No-Debit restriction.',
    confirmLabel: 'Block',
    destructive: true,
  },
  'disable-pnd': {
    title: 'Disable PND',
    description:
      'Are you sure you want to remove the transaction block on this account?',
    confirmLabel: 'Unblock',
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
  'enable-pnd': {
    title: 'PND Enabled',
    description: 'This account has been blocked from transactions.',
  },
  'disable-pnd': {
    title: 'PND Disabled',
    description: 'The transaction block on this account has been removed.',
  },
  'revoke-devices': {
    title: 'Device Access Revoked',
    description: 'Access for all linked devices has been revoked.',
  },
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
  const [contactOpen, setContactOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmState | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)

  const revokeAccess = useRevokeAccess()
  const revokeDevice = useRevokeDevice()
  const enablePnd = useEnablePnd()

  const runConfirmed = (state: ConfirmState) => {
    setConfirm({ ...state })
  }

  const runMutation = async (
    run: () => Promise<unknown>,
    successState: SuccessState
  ) => {
    setActionError(null)
    try {
      await run()
      setConfirm(null)
      setSuccess(successState)
    } catch (err) {
      setConfirm(null)
      setActionError(err)
    }
  }

  const handleAction = (action: AccountAction) => {
    if (!user) return
    if (action === 'update-contact') {
      setContactOpen(true)
      return
    }
    runConfirmed({
      ...ACTION_CONFIRM[action],
      onConfirm: () => {
        if (action === 'revoke-devices') {
          void runMutation(
            () =>
              Promise.all(
                user.devices.map((device) =>
                  revokeDevice.mutateAsync({
                    userId: user.id,
                    deviceId: device.id,
                  })
                )
              ),
            ACTION_SUCCESS[action]
          )
          return
        }
        if (action === 'enable-pnd' || action === 'disable-pnd') {
          void runMutation(
            () =>
              enablePnd.mutateAsync({
                userId: user.id,
                block: action === 'enable-pnd',
              }),
            ACTION_SUCCESS[action]
          )
          return
        }
        void runMutation(
          () =>
            revokeAccess.mutateAsync({
              userId: user.id,
              revokeAccess: REVOKE_ACCESS_MAP[action],
            }),
          ACTION_SUCCESS[action]
        )
      },
    })
  }

  const handleUnlock = () => handleAction('unlock')

  const handleRevokeDevice = (deviceId: string) => {
    if (!user) return
    runConfirmed({
      title: 'Revoke Device Access',
      description:
        'Are you sure you want to revoke access for this device? It will need to log in again.',
      confirmLabel: 'Revoke',
      destructive: true,
      onConfirm: () =>
        void runMutation(
          () => revokeDevice.mutateAsync({ userId: user.id, deviceId }),
          {
            title: 'Device Access Revoked',
            description:
              'Access for this device has been revoked successfully.',
          }
        ),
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

  const initials = getInitials(user?.name ?? name)

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={name ? `${name} details` : 'User details'}
      >
        <div className='flex h-full flex-col overflow-y-auto p-6 sm:py-8'>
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
                  <p className='text-sm text-muted-foreground'>
                    {user.kyc.tier}
                    {user.kyc.completed ? ' · Verified' : ''}
                  </p>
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
            <div className='mt-6 flex flex-col gap-6'>
              <InlineError error={actionError} />

              <AccountStatusChips
                status={user.status}
                pndBlocked={user.pndBlocked}
              />

              {user.locked && <AccountLockedBanner onUnlock={handleUnlock} />}

              <Tabs defaultValue='overview'>
                <TabsList variant='line' className='w-full'>
                  <TabsTrigger value='overview'>Overview</TabsTrigger>
                  <TabsTrigger value='devices'>Devices</TabsTrigger>
                  <TabsTrigger value='transactions'>Transactions</TabsTrigger>
                </TabsList>

                <TabsContent value='overview' className='mt-6'>
                  <div className='flex flex-col gap-6'>
                    <DetailSection title='Personal Information'>
                      <InfoCard
                        rows={[
                          { label: 'Email:', value: user.personal.email },
                          { label: 'Phone:', value: user.personal.phone },
                          { label: 'BVN:', value: user.personal.bvn },
                          { label: 'NIN:', value: user.personal.nin },
                          {
                            label: 'Address type:',
                            value: user.personal.addressType,
                          },
                          {
                            label: 'Field agent:',
                            value: user.personal.fieldAgent,
                          },
                          {
                            label: 'Created at:',
                            value: user.personal.createdAt,
                          },
                        ]}
                      />
                    </DetailSection>

                    <DetailSection title='KYC & Identity'>
                      <InfoCard
                        rows={[
                          {
                            label: 'Completed:',
                            value: user.kyc.completed ? 'Yes' : 'No',
                            valueClassName: user.kyc.completed
                              ? 'text-[#2F9E44]'
                              : 'text-[#E08A3C]',
                          },
                          { label: 'Tier:', value: user.kyc.tier },
                          {
                            label: 'Verified:',
                            value: user.kyc.verified ? 'Yes' : 'No',
                            valueClassName: user.kyc.verified
                              ? 'text-[#2F9E44]'
                              : 'text-[#E08A3C]',
                          },
                        ]}
                      />
                      <div className='mt-3 rounded-[12px] bg-[#F6F6F6] px-4'>
                        <KycPhotoReveal photoUrl={user.kyc.photoUrl} />
                      </div>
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

                    <DetailSection title='Referral'>
                      <InfoCard
                        rows={[
                          { label: 'Code:', value: user.referral.code },
                          {
                            label: 'Referred users:',
                            value: user.referral.referredCount,
                          },
                        ]}
                      />
                    </DetailSection>

                    <DetailSection title='Account Actions'>
                      <AccountActionsGrid
                        status={user.status}
                        pndBlocked={user.pndBlocked}
                        hasDevices={user.devices.length > 0}
                        onAction={handleAction}
                      />
                    </DetailSection>
                  </div>
                </TabsContent>

                <TabsContent value='devices' className='mt-6'>
                  {user.devices.length > 0 ? (
                    <LinkedDevices
                      devices={user.devices}
                      onRevoke={(device) => handleRevokeDevice(device.id)}
                    />
                  ) : (
                    <p className='rounded-[12px] bg-[#F6F6F6] p-4 text-sm text-muted-foreground'>
                      No linked devices.
                    </p>
                  )}
                </TabsContent>

                <TabsContent value='transactions' className='mt-6'>
                  {user.transactions.length > 0 ? (
                    <TransactionHistory transactions={user.transactions} />
                  ) : (
                    <p className='rounded-[12px] bg-[#F6F6F6] p-4 text-sm text-muted-foreground'>
                      No transactions yet.
                    </p>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </DetailDrawer>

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
        isPending={
          revokeAccess.isPending || revokeDevice.isPending || enablePnd.isPending
        }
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
