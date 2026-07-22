import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import {
  usePageHeader,
  useBusinessUser,
  useRevokeAccess,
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
  AccountActionsGrid,
  AccountLockedBanner,
  UserTransactionsTab,
  UserWalletTab,
  type AccountAction,
} from '@/components/users'
import {
  FundWalletDialog,
  filterAccountsByBusiness,
  isFundable,
  type FundWalletValues,
} from '@/components/wallets'
import {
  Business360Header,
  BusinessOverviewTab,
  BusinessKycTab,
  mapToBusinessDetail,
} from '@/components/business'
import type { RevokeAccess } from '@/types/user'

const TABS = ['Overview', 'KYC', 'Wallets', 'Devices', 'Transactions'] as const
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
  Exclude<AccountAction, 'update-contact' | 'revoke-devices'>,
  ConfirmCopy
> = {
  suspend: {
    title: 'Suspend Account',
    description:
      'Are you sure you want to suspend this business account? Access will be lost until reactivated.',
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
}

const ACTION_SUCCESS: Record<
  Exclude<AccountAction, 'update-contact' | 'revoke-devices'>,
  SuccessState
> = {
  suspend: {
    title: 'Account Suspended',
    description: 'This business account has been suspended successfully.',
  },
  'soft-block': {
    title: 'Account Soft Blocked',
    description: 'This business account has been soft blocked successfully.',
  },
  deactivate: {
    title: 'Account Deactivated',
    description: 'This business account has been deactivated successfully.',
  },
  unlock: {
    title: 'Account Unlocked',
    description: 'This business account has been unlocked successfully.',
  },
  'enable-pnd': {
    title: 'PND Enabled',
    description: 'This account has been blocked from transactions.',
  },
  'disable-pnd': {
    title: 'PND Disabled',
    description: 'The transaction block on this account has been removed.',
  },
}

export default function BusinessDetailPage() {
  const { businessId } = useParams<{ businessId: string }>()
  const [tab, setTab] = useState<Tab>('Overview')
  const [confirm, setConfirm] = useState<ConfirmState | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)
  const [fundOpen, setFundOpen] = useState(false)

  const businessQuery = useBusinessUser(businessId ?? null)
  const revokeAccess = useRevokeAccess()
  const enablePnd = useEnablePnd()

  const detail = useMemo(
    () => (businessQuery.data ? mapToBusinessDetail(businessQuery.data) : null),
    [businessQuery.data],
  )

  const walletQuery = useWalletByEmail(
    tab === 'Wallets' ? (detail?.email ?? null) : null,
  )
  const fundWallet = useFundWallet()
  const businessAccounts = filterAccountsByBusiness(
    walletQuery.data?.account,
    true,
  )
  const ngnAccounts = businessAccounts?.filter((a) => a.currency === 'NGN')
  const ngnAccount =
    ngnAccounts?.find((a) => isFundable(a)) ?? ngnAccounts?.[0] ?? null

  usePageHeader(
    detail?.name ?? 'Business',
    'Business details, KYC, wallets and transactions',
  )

  if (!businessId) return <Navigate to='/users/business' replace />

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
    if (!detail || action === 'update-contact' || action === 'revoke-devices')
      return
    setConfirm({
      ...ACTION_CONFIRM[action],
      onConfirm: () => {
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

  const isLoading = businessQuery.isLoading
  const isError = businessQuery.isError

  return (
    <>
      <Helmet>
        <title>{`${detail?.name ?? 'Business'} · Business Accounts · Dasamonie`}</title>
      </Helmet>

      {isError ? (
        <ErrorState
          error={businessQuery.error}
          onRetry={() => businessQuery.refetch()}
        />
      ) : isLoading || !detail ? (
        <LoadingState label='Loading business…' />
      ) : (
        <div className='flex flex-1 flex-col gap-5'>
          <Business360Header business={detail} />

          <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
            <InlineError error={actionError} />

            {detail.locked && <AccountLockedBanner onUnlock={handleUnlock} />}

            <SegmentedTabs tabs={TABS} active={tab} onChange={setTab} />

            {tab === 'Overview' && (
              <>
                <BusinessOverviewTab business={detail} />
                <DetailSection title='Account Actions'>
                  <AccountActionsGrid
                    status={detail.status}
                    pndBlocked={detail.pndBlocked}
                    hasDevices={false}
                    actions={
                      detail.status === 'none'
                        ? [
                            'suspend',
                            'soft-block',
                            'deactivate',
                            detail.pndBlocked ? 'disable-pnd' : 'enable-pnd',
                          ]
                        : ['unlock', detail.pndBlocked ? 'disable-pnd' : 'enable-pnd']
                    }
                    onAction={handleAction}
                  />
                </DetailSection>
              </>
            )}
            {tab === 'KYC' && <BusinessKycTab business={detail} />}
            {tab === 'Wallets' && (
              <UserWalletTab
                accounts={businessAccounts}
                isLoading={walletQuery.isLoading}
                isError={walletQuery.isError}
                error={walletQuery.error}
                onRetry={() => walletQuery.refetch()}
                onFund={() => setFundOpen(true)}
              />
            )}
            {tab === 'Devices' &&
              (detail.devices.length > 0 ? (
                <div className='flex flex-col gap-3 rounded-[12px] bg-[#F6F6F6] p-4'>
                  {detail.devices.map((device, index) => (
                    <div
                      key={`${device.platform}-${index}`}
                      className='flex items-center justify-between gap-4'
                    >
                      <div className='min-w-0'>
                        <p className='truncate text-sm font-semibold text-foreground'>
                          {device.trusted
                            ? `${device.platform} (Trusted)`
                            : device.platform}
                        </p>
                        <p className='text-xs text-muted-foreground'>
                          Last seen: {device.lastSeen}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className='rounded-[12px] bg-[#F6F6F6] p-4 text-sm text-muted-foreground'>
                  No linked devices.
                </p>
              ))}
            {tab === 'Transactions' && (
              <UserTransactionsTab email={detail.email} />
            )}
          </div>
        </div>
      )}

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
        isPending={revokeAccess.isPending || enablePnd.isPending}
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
