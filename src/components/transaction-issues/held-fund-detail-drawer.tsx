import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import type { HeldFund } from '@/types/transaction-issue'

interface HeldFundDetailDrawerProps {
  fund: HeldFund | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onResolve: (fund: HeldFund) => void
  isResolving?: boolean
}

export function HeldFundDetailDrawer({
  fund,
  open,
  onOpenChange,
  onResolve,
  isResolving = false,
}: HeldFundDetailDrawerProps) {
  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={fund ? `Held fund ${fund.reference}` : 'Held fund details'}
    >
      {!fund ? null : (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div className='min-w-0'>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  Held fund
                </h2>
                <p className='mt-1 text-sm break-all text-muted-foreground'>
                  Reference: {fund.reference}
                </p>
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

            <div className='mt-7 flex flex-col gap-7'>
              <div className='rounded-[12px] bg-brand-100 p-5 text-center'>
                <p className='text-xs font-medium tracking-wide text-brand-700 uppercase'>
                  Amount held
                </p>
                <p className='mt-1 text-3xl font-bold text-navy-700'>
                  {formatCurrency(fund.amount, fund.currency)}
                </p>
              </div>

              <DetailSection title='Customer'>
                <InfoCard
                  rows={[
                    { label: 'Name:', value: fund.fullName },
                    { label: 'Email:', value: fund.email },
                    { label: 'User ID:', value: fund.userId },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Hold details'>
                <InfoCard
                  rows={[
                    { label: 'Account number:', value: fund.accountNumber },
                    { label: 'Currency:', value: fund.currency },
                    { label: 'Reference:', value: fund.reference },
                    { label: 'Date held:', value: formatDateTime(fund.createdAt) },
                  ]}
                />
              </DetailSection>

              <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-muted-foreground'>
                Resolving this hold releases the funds back to the customer&rsquo;s
                account. This cannot be undone.
              </p>
            </div>
          </div>

          <footer className='border-t border-[#F1F1F1] p-6'>
            <button
              type='button'
              onClick={() => onResolve(fund)}
              disabled={isResolving}
              className='w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
            >
              Resolve &amp; return funds
            </button>
          </footer>
        </div>
      )}
    </DetailDrawer>
  )
}
