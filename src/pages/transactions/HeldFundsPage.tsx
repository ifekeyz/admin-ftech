import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useSearchParams } from 'react-router-dom'
import {
  useDebounce,
  usePageHeader,
  useHeldFunds,
  useResolveHeldFund,
} from '@/hooks'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  EmptyState,
  ErrorState,
  InlineError,
  LoadingState,
  Pagination,
  ResponsiveTable,
} from '@/components/common'
import { HELD_FUND_COLUMNS, HeldFundDetailDrawer } from '@/components/transaction-issues'
import { cn, formatCurrency } from '@/lib/utils'
import type { HeldFund } from '@/types/transaction-issue'

const PAGE_SIZE = 20

export default function HeldFundsPage() {
  usePageHeader(
    'Held Funds',
    'Release customer funds held from failed or incomplete bill payments',
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const [page, setPage] = useState(1)
  const [userIdFilter, setUserIdFilter] = useState('')
  const [pendingResolve, setPendingResolve] = useState<HeldFund | null>(null)
  const [resolved, setResolved] = useState<{ amount: number; currency: string } | null>(
    null,
  )

  const debouncedUserId = useDebounce(userIdFilter.trim(), 400)
  const filterPending = userIdFilter.trim() !== debouncedUserId

  const selectedRef = searchParams.get('ref')
  const setSelectedRef = (reference: string | null) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (reference) next.set('ref', reference)
        else next.delete('ref')
        return next
      },
      { replace: true },
    )
  }

  const handleUserIdChange = (value: string) => {
    setUserIdFilter(value)
    setPage(1)
  }

  const { data, isLoading, isFetching, isError, error, refetch } = useHeldFunds({
    userId: debouncedUserId || undefined,
    page,
    limit: PAGE_SIZE,
  })
  const resolveHeldFund = useResolveHeldFund()

  const items = useMemo<HeldFund[]>(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + items.length

  const selectedFund = selectedRef
    ? (items.find((item) => item.reference === selectedRef) ?? null)
    : null

  const confirmResolve = () => {
    if (!pendingResolve) return
    const target = pendingResolve
    resolveHeldFund.mutate(
      { userId: target.userId, reference: target.reference },
      {
        onSuccess: (result) => {
          setPendingResolve(null)
          setSelectedRef(null)
          setResolved({
            amount: result?.amount ?? target.amount,
            currency: target.currency,
          })
        },
      },
    )
  }

  return (
    <>
      <Helmet>
        <title>Held Funds · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <section className='flex flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
          <div className='flex items-center gap-4'>
            <div className='grid size-12 shrink-0 place-items-center rounded-full bg-brand-100 text-lg font-bold text-brand-700'>
              {total}
            </div>
            <div>
              <p className='text-base font-bold text-foreground'>
                {total === 1
                  ? 'Fund awaiting resolution'
                  : 'Funds awaiting resolution'}
              </p>
              <p className='text-sm text-muted-foreground'>
                Each hold can be released back to the customer&rsquo;s account.
              </p>
            </div>
          </div>

          <div className='flex flex-col gap-2 sm:max-w-sm'>
            <label
              htmlFor='held-funds-user-filter'
              className='text-sm font-semibold text-foreground'
            >
              Filter by User ID
            </label>
            <div className='relative'>
              <input
                id='held-funds-user-filter'
                value={userIdFilter}
                onChange={(event) => handleUserIdChange(event.target.value)}
                placeholder='Paste a customer user ID'
                className='h-11 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 pr-9 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
              />
              {userIdFilter && (
                <button
                  type='button'
                  onClick={() => handleUserIdChange('')}
                  aria-label='Clear user ID filter'
                  className='absolute inset-y-0 right-2 grid place-items-center px-1 text-muted-foreground outline-none hover:text-foreground'
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </section>

        <div className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          {isError ? (
            <ErrorState error={error} onRetry={() => refetch()} />
          ) : isLoading ? (
            <LoadingState label='Loading held funds…' />
          ) : items.length === 0 ? (
            <EmptyState
              title='No held funds'
              description={
                debouncedUserId
                  ? 'This customer has no funds currently held.'
                  : 'There are no customer funds held for resolution right now.'
              }
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <ResponsiveTable
                columns={HELD_FUND_COLUMNS}
                rows={items}
                getRowKey={(row) => row.reference}
                minWidth={860}
                onRowClick={(row) => setSelectedRef(row.reference)}
                className={cn(
                  'transition-opacity',
                  (isFetching || filterPending) &&
                    'pointer-events-none opacity-50',
                )}
                actionClassName='w-[120px] whitespace-nowrap'
                renderActions={(row) => (
                  <button
                    type='button'
                    onClick={() => setPendingResolve(row)}
                    className='rounded-full border border-navy-700 px-4 py-2 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-navy-700 hover:text-white focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Resolve
                  </button>
                )}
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
        </div>
      </div>

      <HeldFundDetailDrawer
        fund={selectedFund}
        open={selectedFund !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedRef(null)
        }}
        onResolve={(fund) => setPendingResolve(fund)}
        isResolving={resolveHeldFund.isPending}
      />

      <ConfirmActionDialog
        open={pendingResolve !== null}
        onOpenChange={(open) => {
          if (!open && !resolveHeldFund.isPending) setPendingResolve(null)
        }}
        title='Resolve held fund'
        description={
          pendingResolve
            ? `Release ${formatCurrency(pendingResolve.amount, pendingResolve.currency)} back to ${pendingResolve.fullName}. This cannot be undone.`
            : ''
        }
        confirmLabel='Resolve & return'
        isPending={resolveHeldFund.isPending}
        onConfirm={confirmResolve}
      />

      <InlineError
        error={resolveHeldFund.error}
        className='fixed right-5 bottom-5 z-50 max-w-md'
      />

      <ActionSuccessDialog
        open={resolved !== null}
        onOpenChange={(open) => {
          if (!open) setResolved(null)
        }}
        title='Held fund resolved'
        description={
          resolved
            ? `${formatCurrency(resolved.amount, resolved.currency)} has been returned to the customer.`
            : ''
        }
      />
    </>
  )
}
