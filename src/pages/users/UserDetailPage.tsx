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
  REVOKE_ACCESS_MAP,
  USER_ACTION_CONFIRM,
  USER_ACTION_SUCCESS,
  type AccountAction,
  type UpdateContactValues,
} from '@/components/users'
import {
  FundWalletDialog,
  filterAccountsByBusiness,
  isFundable,
  type FundWalletValues,
} from '@/components/wallets'
import { ReassignAgentDialog } from '@/components/field-agents'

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

export default function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>()
  const [tab, setTab] = useState<Tab>('Overview')
  const handleTabChange = (next: Tab) => setTab(next)
  const [contactOpen, setContactOpen] = useState(false)
  const [fundOpen, setFundOpen] = useState(false)
  const [reassignOpen, setReassignOpen] = useState(false)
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
  const toggleAccountBlock = useToggleVirtualAccountBlock()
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
      ...USER_ACTION_CONFIRM[action],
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
            USER_ACTION_SUCCESS[action],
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

  const handleTogglePnd = (account: {
    accountNumber: string
    isBlocked: boolean
  }) => {
    const nextBlock = !account.isBlocked
    runConfirmed({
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
                <DetailSection title='Field Agent'>
                  <div className='flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-[#F6F6F6] p-4'>
                    <p className='text-sm text-muted-foreground'>
                      Move this user to a different field agent.
                    </p>
                    <button
                      type='button'
                      onClick={() => setReassignOpen(true)}
                      className='rounded-full border border-navy-700 px-4 py-2 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-navy-700 hover:text-white focus-visible:ring-2 focus-visible:ring-navy-700/40'
                    >
                      Reassign field agent
                    </button>
                  </div>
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
                onTogglePnd={handleTogglePnd}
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

      <ReassignAgentDialog
        open={reassignOpen && Boolean(detail)}
        onOpenChange={setReassignOpen}
        userId={detail?.id ?? ''}
        userName={detail?.name ?? ''}
        onReassigned={() => {
          setReassignOpen(false)
          setSuccess({
            title: 'Field agent reassigned',
            description:
              'This user has been moved to the selected field agent.',
          })
        }}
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
