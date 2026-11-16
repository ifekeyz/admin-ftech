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
  useToggleVirtualAccountBlock,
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
  REVOKE_ACCESS_MAP,
  USER_ACTION_CONFIRM,
  USER_ACTION_SUCCESS,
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

export default function BusinessDetailPage() {
  const { businessId } = useParams<{ businessId: string }>()
  const [tab, setTab] = useState<Tab>('Overview')
  const handleTabChange = (next: Tab) => setTab(next)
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
  const toggleAccountBlock = useToggleVirtualAccountBlock()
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

  const handleTogglePnd = (account: {
    accountNumber: string
    isBlocked: boolean
  }) => {
    const nextBlock = !account.isBlocked
    setConfirm({
      title: nextBlock ? 'Activate PND' : 'Deactivate PND',
      description: nextBlock
        ? `Are you sure you want to activate PND for ${account.accountNumber}? This will block transactions for this wallet.`
        : `Are you sure you want to deactivate PND for ${account.accountNumber}? This will allow transactions again.`,
      confirmLabel: nextBlock ? 'Activate' : 'Deactivate',
      destructive: nextBlock,
      onConfirm: () =>
        void runMutation(
          () =>
            toggleAccountBlock.mutateAsync({
              accountNumber: account.accountNumber,
              block: nextBlock,
            }),
          {
            title: nextBlock ? 'PND Activated' : 'PND Deactivated',
            description: nextBlock
              ? 'This wallet is now blocked from transactions.'
              : 'This wallet can transact again.',
          },
        ),
    })
  }

  const handleAction = (action: AccountAction) => {
    if (!detail || action === 'update-contact' || action === 'revoke-devices')
      return
    setConfirm({
      ...USER_ACTION_CONFIRM[action],
      onConfirm: () => {
        if (action === 'enable-pnd' || action === 'disable-pnd') {
          void runMutation(
            () =>
              enablePnd.mutateAsync({
                userId: detail.id,
                block: action === 'enable-pnd',
              }),
            USER_ACTION_SUCCESS[action],
          )
          return
        }
        void runMutation(
          () =>
            revokeAccess.mutateAsync({
              userId: detail.id,
              revokeAccess: REVOKE_ACCESS_MAP[action],
            }),
          USER_ACTION_SUCCESS[action],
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

            <SegmentedTabs
              tabs={TABS}
              active={tab}
              onChange={handleTabChange}
            />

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
                        : [
                            'unlock',
                            detail.pndBlocked ? 'disable-pnd' : 'enable-pnd',
                          ]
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
                onTogglePnd={handleTogglePnd}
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
        isPending={
          revokeAccess.isPending ||
          enablePnd.isPending ||
          toggleAccountBlock.isPending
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
