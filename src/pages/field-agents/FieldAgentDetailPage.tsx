import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import {
  useAgentPayouts,
  useCreateAgentPayout,
  useFieldAgentStaffUsers,
  usePageHeader,
} from '@/hooks'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  LoadingState,
  ErrorState,
  EmptyState,
  Pagination,
  ResponsiveTable,
  SegmentedTabs,
  type ResponsiveColumn,
} from '@/components/common'
import { Switch } from '@/components/ui/switch'
import { formatCurrency, formatFullDate } from '@/lib/utils'
import type { AgentPayout, CreateAgentPayoutPayload } from '@/types/agent-payout'
import {
  AgentKpiPanel,
  CreateAgentPayoutDialog,
  FieldAgentHeader,
  FieldAgentUsersTable,
  ReassignAgentDialog,
  mapOnboardedUserToRow,
  parsePayoutAmount,
  type CreateAgentPayoutValues,
  type OnboardedUserRow,
} from '@/components/field-agents'

const PAGE_SIZE = 20
const TABS = ['Onboarded Users', 'Payouts', 'KPIs'] as const
type DetailTab = (typeof TABS)[number]

const PAYOUT_COLUMNS: ResponsiveColumn<AgentPayout>[] = [
  {
    key: 'amount',
    header: 'Amount',
    primary: true,
    render: (row) => formatCurrency(row.amount, 'NGN'),
  },
  { key: 'reason', header: 'Reason', render: (row) => row.reason },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span className='rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700'>
        {row.status}
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Created',
    collapsible: true,
    render: (row) => formatFullDate(row.createdAt),
  },
]

export default function FieldAgentDetailPage() {
  const { staffId } = useParams<{ staffId: string }>()
  const [page, setPage] = useState(1)
  const [safeHavenOnly, setSafeHavenOnly] = useState(false)
  const [tab, setTab] = useState<DetailTab>('Onboarded Users')
  const [payoutPage, setPayoutPage] = useState(1)
  const [payoutFormOpen, setPayoutFormOpen] = useState(false)
  const [pendingPayout, setPendingPayout] = useState<CreateAgentPayoutPayload | null>(null)
  const [payoutSuccess, setPayoutSuccess] = useState(false)
  const [reassignTarget, setReassignTarget] = useState<OnboardedUserRow | null>(null)
  const [reassignSuccess, setReassignSuccess] = useState(false)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useFieldAgentStaffUsers(staffId ?? null, {
      page,
      limit: PAGE_SIZE,
      safeHavenOnly: safeHavenOnly || undefined,
    })

  usePageHeader(
    data?.staff.fullName ?? 'Field Agent',
    'Users onboarded by this agent',
  )

  const users = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + users.length

  const rows = useMemo(() => users.map(mapOnboardedUserToRow), [users])
  const payoutsQuery = useAgentPayouts(
    tab === 'Payouts' && staffId
      ? { staffId, page: payoutPage, limit: PAGE_SIZE }
      : undefined,
    { enabled: tab === 'Payouts' && Boolean(staffId) },
  )
  const createPayout = useCreateAgentPayout()
  const payouts = payoutsQuery.data?.items ?? []
  const payoutTotal = payoutsQuery.data?.total ?? 0
  const payoutTotalPages = Math.max(1, Math.ceil(payoutTotal / PAGE_SIZE))

  const handleToggleSafeHaven = (checked: boolean) => {
    setSafeHavenOnly(checked)
    setPage(1)
  }

  const handlePayoutFormSubmit = (values: CreateAgentPayoutValues) => {
    setPendingPayout({
      staffId: staffId as string,
      amount: parsePayoutAmount(values.amount),
      reason: values.reason.trim(),
      note: values.note?.trim() || undefined,
    })
    setPayoutFormOpen(false)
  }

  const confirmPayout = () => {
    if (!pendingPayout) return
    createPayout.mutate(pendingPayout, {
      onSuccess: () => {
        setPendingPayout(null)
        setPayoutSuccess(true)
      },
    })
  }

  return (
    <>
      <Helmet>
        <title>{`${data?.staff.fullName ?? 'Field Agent'} · Field Agents · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        {isError ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <ErrorState error={error} onRetry={() => refetch()} />
          </div>
        ) : isLoading ? (
          <div className='rounded-[16px] bg-card p-5 sm:p-6'>
            <LoadingState label='Loading agent…' />
          </div>
        ) : (
          data && (
            <>
              {data.staff && (
                <FieldAgentHeader staff={data.staff} stats={data.stats} />
              )}

              <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
                <SegmentedTabs tabs={TABS} active={tab} onChange={setTab} />

                {tab === 'Onboarded Users' ? (
                  <>
                    <div className='flex items-center justify-between gap-4'>
                      <h3 className='text-lg font-semibold text-foreground'>Onboarded Users</h3>
                      <label className='flex items-center gap-2.5 text-sm font-medium text-foreground'>
                        SafeHaven only
                        <Switch
                          checked={safeHavenOnly}
                          onCheckedChange={handleToggleSafeHaven}
                          aria-label='Filter to SafeHaven users only'
                        />
                      </label>
                    </div>
                    {rows.length === 0 ? (
                      <EmptyState
                        title='No onboarded users found'
                        description={safeHavenOnly ? 'No SafeHaven users match this filter.' : 'This agent has not onboarded any users yet.'}
                      />
                    ) : (
                      <div className={`flex flex-1 flex-col ${isFetching ? 'pointer-events-none opacity-50 transition-opacity' : 'transition-opacity'}`}>
                        <FieldAgentUsersTable
                          rows={rows}
                          onReassign={setReassignTarget}
                        />
                        <div className='mt-auto pt-6'>
                          <Pagination
                            page={page}
                            totalPages={totalPages}
                            rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
                            onPageChange={setPage}
                          />
                        </div>
                      </div>
                    )}
                  </>
                ) : tab === 'KPIs' ? (
                  <AgentKpiPanel staffId={staffId as string} />
                ) : (
                  <>
                    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
                      <div>
                        <h3 className='text-lg font-semibold text-foreground'>Agent payouts</h3>
                        <p className='mt-1 text-sm text-muted-foreground'>Review and create payouts for {data.staff.fullName}.</p>
                      </div>
                      <button
                        type='button'
                        onClick={() => setPayoutFormOpen(true)}
                        className='self-start rounded-full bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 sm:self-auto'
                      >
                        Create payout
                      </button>
                    </div>
                    {payoutsQuery.isError ? (
                      <ErrorState error={payoutsQuery.error} onRetry={() => payoutsQuery.refetch()} />
                    ) : payoutsQuery.isLoading ? (
                      <LoadingState label='Loading payout history…' />
                    ) : payouts.length === 0 ? (
                      <EmptyState title='No payouts for this agent' description='Payouts created for this agent will appear here.' />
                    ) : (
                      <>
                        <ResponsiveTable columns={PAYOUT_COLUMNS} rows={payouts} getRowKey={(row) => row._id} minWidth={700} className={payoutsQuery.isFetching ? 'pointer-events-none opacity-50 transition-opacity' : ''} />
                        <Pagination
                          page={payoutPage}
                          totalPages={payoutTotalPages}
                          rangeLabel={`Showing ${(payoutPage - 1) * PAGE_SIZE + 1}–${(payoutPage - 1) * PAGE_SIZE + payouts.length} of ${payoutTotal}`}
                          onPageChange={setPayoutPage}
                        />
                      </>
                    )}
                  </>
                )}
              </div>
            </>
          )
        )}
      </div>
      <CreateAgentPayoutDialog
        open={payoutFormOpen}
        onOpenChange={setPayoutFormOpen}
        agentName={data?.staff.fullName ?? 'this agent'}
        onSubmit={handlePayoutFormSubmit}
      />
      <ConfirmActionDialog
        open={pendingPayout !== null}
        onOpenChange={(open) => !open && setPendingPayout(null)}
        title='Confirm agent payout'
        description={pendingPayout ? `You are sending ${formatCurrency(pendingPayout.amount, 'NGN')} to ${data?.staff.fullName ?? 'this agent'}. This action will be recorded as a payout.` : ''}
        confirmLabel='Create payout'
        isPending={createPayout.isPending}
        error={createPayout.error}
        onConfirm={confirmPayout}
      />
      <ActionSuccessDialog
        open={payoutSuccess}
        onOpenChange={setPayoutSuccess}
        title='Payout created'
        description='The payout was created successfully.'
      />
      <ReassignAgentDialog
        open={reassignTarget !== null}
        onOpenChange={(open) => !open && setReassignTarget(null)}
        userId={reassignTarget?.id ?? ''}
        userName={reassignTarget?.name ?? ''}
        currentAgentIdentity={data?.staff.accountManagerIdentity}
        currentAgentName={data?.staff.fullName}
        onReassigned={() => {
          setReassignTarget(null)
          setReassignSuccess(true)
          refetch()
        }}
      />
      <ActionSuccessDialog
        open={reassignSuccess}
        onOpenChange={setReassignSuccess}
        title='User reassigned'
        description='The user has been moved to the selected field agent.'
      />
    </>
  )
}
