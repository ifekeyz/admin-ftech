import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import {
  usePageHeader,
  useUser,
  useUserSummary,
  useRevokeAccess,
  useRevokeDevice,
  useEnablePnd,
  useWalletByEmail,
  useFundWallet,
} from '@/hooks'
import {
  SegmentedTabs,
  DetailSection,
  LoadingState,
  ErrorState,
  InlineError,
  ActionSuccessDialog,
  ConfirmActionDialog,
} from '@/components/common'
import {
  User360Header,
  UserOverviewTab,
  UserKycTab,
  UserWalletTab,
  LinkedDevices,
  UserTransactionsTab,
  AccountActionsGrid,
  AccountLockedBanner,
  UpdateContactDialog,
  mapToUserDetail,
  fallbackListItem,
  type AccountAction,
  type UpdateContactValues,
} from '@/components/users'
import {
  FundWalletDialog,
  filterAccountsByBusiness,
  isFundable,
  type FundWalletValues,
} from '@/components/wallets'
import type { RevokeAccess } from '@/types/user'

const TABS = ['Overview', 'KYC', 'Wallet', 'Devices', 'Transactions'] as const
type Tab = (typeof TABS)[number]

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

export default function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>()
  const [tab, setTab] = useState<Tab>('Overview')
  const handleTabChange = (next: Tab) => setTab(next)
  const [contactOpen, setContactOpen] = useState(false)
  const [fundOpen, setFundOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmState | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)

  const userQuery = useUser(userId ?? null)
  const summaryQuery = useUserSummary(userId ?? null)

  const revokeAccess = useRevokeAccess()
  const revokeDevice = useRevokeDevice()
  const enablePnd = useEnablePnd()

  const detail = useMemo(() => {
    if (!userId || !summaryQuery.data) return null
    return mapToUserDetail(
      fallbackListItem(userId, summaryQuery.data),
      userQuery.data,
      summaryQuery.data,
    )
  }, [userId, userQuery.data, summaryQuery.data])

  const walletQuery = useWalletByEmail(
    tab === 'Wallet' ? (detail?.personal.email ?? null) : null,
  )
  const fundWallet = useFundWallet()
  const personalAccounts = filterAccountsByBusiness(
    walletQuery.data?.account,
    false,
  )
  const ngnAccounts = personalAccounts?.filter((a) => a.currency === 'NGN')
  const ngnAccount =
    ngnAccounts?.find((a) => isFundable(a)) ?? ngnAccounts?.[0] ?? null

  usePageHeader(
    detail?.name ?? 'User',
    'Account details, KYC, wallet, devices and transactions',
  )

  if (!userId) return <Navigate to='/users' replace />

  const isLoading = summaryQuery.isLoading || userQuery.isLoading
  const isError = summaryQuery.isError || userQuery.isError

  const runConfirmed = (state: ConfirmState) => setConfirm({ ...state })

  const runMutation = async (
    run: () => Promise<unknown>,
    successState: SuccessState,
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
    if (!detail) return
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
                detail.devices.map((device) =>
                  revokeDevice.mutateAsync({
                    userId: detail.id,
                    deviceId: device.id,
                  }),
                ),
              ),
            ACTION_SUCCESS[action],
          )
          return
        }
        if (action === 'enable-pnd' || action === 'disable-pnd') {
          void runMutation(
            () =>
              enablePnd.mutateAsync({
                userId: detail.id,
                block: action === 'enable-pnd',
              }),
            ACTION_SUCCESS[action],
          )
          return
        }
        void runMutation(
          () =>
            revokeAccess.mutateAsync({
              userId: detail.id,
              revokeAccess: REVOKE_ACCESS_MAP[action],
            }),
          ACTION_SUCCESS[action],
        )
      },
    })
  }

  const handleUnlock = () => handleAction('unlock')

  const handleRevokeDevice = (deviceId: string) => {
    if (!detail) return
    runConfirmed({
      title: 'Revoke Device Access',
      description:
        'Are you sure you want to revoke access for this device? It will need to log in again.',
      confirmLabel: 'Revoke',
      destructive: true,
      onConfirm: () =>
        void runMutation(
          () => revokeDevice.mutateAsync({ userId: detail.id, deviceId }),
          {
            title: 'Device Access Revoked',
            description:
              'Access for this device has been revoked successfully.',
          },
        ),
    })
  }

  const handleUpdateContact = (values: UpdateContactValues) => {
    console.log('[user-action]', 'update-contact', detail?.id, values)
    setContactOpen(false)
    setSuccess({
      title: 'Contact Info Updated',
      description: "The account's contact details have been updated.",
    })
  }

  const handleFund = async (values: FundWalletValues) => {
    if (!ngnAccount) return
    setActionError(null)
    try {
      await fundWallet.mutateAsync({
        accountNumber: ngnAccount.accountNumber,
        debitAccountNumber: values.debitAccountNumber,
        amount: Number(values.amount.replace(/[,\s]/g, '')),
        reason: values.reason,
      })
      await walletQuery.refetch()
      setFundOpen(false)
      setSuccess({
        title: 'Wallet Funded',
        description: 'This wallet has been credited successfully.',
      })
    } catch (err) {
      setActionError(err)
    }
  }

  return (
    <>
      <Helmet>
        <title>{`${detail?.name ?? 'User'} · Users · Dasamonie`}</title>
      </Helmet>

      {isError ? (
        <ErrorState
          error={summaryQuery.error ?? userQuery.error}
          onRetry={() => {
            summaryQuery.refetch()
            userQuery.refetch()
          }}
        />
      ) : isLoading || !detail ? (
        <LoadingState label='Loading user…' />
      ) : (
        <div className='flex flex-1 flex-col gap-5'>
          <User360Header user={detail} />

          <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
            <InlineError error={actionError} />

            {detail.locked && <AccountLockedBanner onUnlock={handleUnlock} />}

            <SegmentedTabs
              tabs={TABS}
              active={tab}
              onChange={handleTabChange}
            />

            {tab === 'Overview' && (
              <>
                <UserOverviewTab user={detail} />
                <DetailSection title='Account Actions'>
                  <AccountActionsGrid
                    status={detail.status}
                    pndBlocked={detail.pndBlocked}
                    hasDevices={detail.devices.length > 0}
                    onAction={handleAction}
                  />
                </DetailSection>
              </>
            )}
            {tab === 'KYC' && <UserKycTab user={detail} />}
            {tab === 'Wallet' && (
              <UserWalletTab
                accounts={personalAccounts}
                isLoading={walletQuery.isLoading}
                isError={walletQuery.isError}
                error={walletQuery.error}
                onRetry={() => walletQuery.refetch()}
                onFund={() => setFundOpen(true)}
              />
            )}
            {tab === 'Devices' &&
              (detail.devices.length > 0 ? (
                <LinkedDevices
                  devices={detail.devices}
                  onRevoke={(device) => handleRevokeDevice(device.id)}
                />
              ) : (
                <p className='rounded-[12px] bg-[#F6F6F6] p-4 text-sm text-muted-foreground'>
                  No linked devices.
                </p>
              ))}
            {tab === 'Transactions' && (
              <UserTransactionsTab email={detail.personal.email} />
            )}
          </div>
        </div>
      )}

      <UpdateContactDialog
        open={contactOpen}
        onOpenChange={setContactOpen}
        onSubmit={handleUpdateContact}
        onSendOtp={(email) => console.log('[user-action]', 'send-otp', email)}
      />

      <FundWalletDialog
        open={fundOpen}
        onOpenChange={setFundOpen}
        accountNumber={ngnAccount?.accountNumber ?? ''}
        accountName={ngnAccount?.accountName ?? ''}
        onSubmit={handleFund}
        isSubmitting={fundWallet.isPending}
      />

      <ConfirmActionDialog
        open={confirm !== null}
        onOpenChange={(value) => !value && setConfirm(null)}
        title={confirm?.title ?? ''}
        description={confirm?.description ?? ''}
        confirmLabel={confirm?.confirmLabel ?? 'Confirm'}
        destructive={confirm?.destructive}
        isPending={
          revokeAccess.isPending ||
          revokeDevice.isPending ||
          enablePnd.isPending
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
