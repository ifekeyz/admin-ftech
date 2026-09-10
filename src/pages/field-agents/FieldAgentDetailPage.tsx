import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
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
  AmountInput,
  ConfirmActionDialog,
  InlineError,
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
  FieldAgentHeader,
  FieldAgentUsersTable,
  mapOnboardedUserToRow,
} from '@/components/field-agents'

const PAGE_SIZE = 20
const TABS = ['Onboarded Users', 'Payouts'] as const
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
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [note, setNote] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [pendingPayout, setPendingPayout] = useState<CreateAgentPayoutPayload | null>(null)
  const [payoutSuccess, setPayoutSuccess] = useState(false)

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

  const handlePayoutSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)
    const numericAmount = Number(amount.replace(/,/g, ''))
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError('Enter a valid payout amount.')
      return
    }
    if (!reason.trim()) {
      setFormError('Enter a payout reason.')
      return
    }
    setPendingPayout({
      staffId: staffId as string,
      amount: numericAmount,
      reason: reason.trim(),
      note: note.trim() || undefined,
    })
  }

  const confirmPayout = () => {
    if (!pendingPayout) return
    createPayout.mutate(pendingPayout, {
      onSuccess: () => {
        setPendingPayout(null)
        setAmount('')
        setReason('')
        setNote('')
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
                        <FieldAgentUsersTable rows={rows} />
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
                ) : (
                  <>
                    <div>
                      <h3 className='text-lg font-semibold text-foreground'>Agent payouts</h3>
                      <p className='mt-1 text-sm text-muted-foreground'>Create and review payouts for {data.staff.fullName}.</p>
                    </div>
                    <form onSubmit={handlePayoutSubmit} className='grid gap-4 rounded-xl bg-muted/50 p-4 lg:grid-cols-[1fr_1fr_1.5fr_auto] lg:items-end'>
                      <label className='flex flex-col gap-2 text-sm font-semibold'>
                        Amount
                        <AmountInput value={amount} onChange={setAmount} prefix='₦' placeholder='0.00' />
                      </label>
                      <label className='flex flex-col gap-2 text-sm font-semibold'>
                        Reason
                        <input value={reason} onChange={(event) => setReason(event.target.value)} placeholder='e.g. Commission' className='h-12 rounded-[8px] border border-[#E7E7E7] bg-card px-4 text-sm font-normal outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25' />
                      </label>
                      <label className='flex flex-col gap-2 text-sm font-semibold'>
                        Note <span className='font-normal text-muted-foreground'>(optional)</span>
                        <input value={note} onChange={(event) => setNote(event.target.value)} placeholder='Add context for the payout' className='h-12 rounded-[8px] border border-[#E7E7E7] bg-card px-4 text-sm font-normal outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25' />
                      </label>
                      <button type='submit' className='h-12 rounded-full bg-navy-700 px-6 text-sm font-semibold text-white hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'>Review payout</button>
                    </form>
                    {formError && <p className='text-sm font-medium text-destructive'>{formError}</p>}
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
      <ConfirmActionDialog
        open={pendingPayout !== null}
        onOpenChange={(open) => !open && setPendingPayout(null)}
        title='Confirm agent payout'
        description={pendingPayout ? `You are sending ${formatCurrency(pendingPayout.amount, 'NGN')} to ${data?.staff.fullName ?? 'this agent'}. This action will be recorded as a payout.` : ''}
        confirmLabel='Create payout'
        isPending={createPayout.isPending}
        onConfirm={confirmPayout}
      />
      <InlineError error={createPayout.error} className='fixed right-5 bottom-5 z-50 max-w-md' />
      <ActionSuccessDialog
        open={payoutSuccess}
        onOpenChange={setPayoutSuccess}
        title='Payout created'
        description='The payout was created successfully.'
      />
    </>
  )
}
