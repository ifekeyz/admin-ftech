import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { CustomerPlanRow, LedgerEntry } from '@/types/savings'

interface PlanLedgerDrawerProps {
  plan: CustomerPlanRow | null
  entries: LedgerEntry[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PlanLedgerDrawer({
  plan,
  entries,
  open,
  onOpenChange,
}: PlanLedgerDrawerProps) {
  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={plan ? `Plan Ledger — ${plan.planRef}` : 'Plan Ledger'}
    >
      {plan && (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground'>{plan.planRef}</h2>
                <p className='mt-1 text-sm text-muted-foreground'>
                  {plan.product} · {plan.balance}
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
              <DetailSection title='Plan Summary'>
                <InfoCard
                  rows={[
                    { label: 'Principal:', value: plan.principal ?? '—' },
                    { label: 'Accrued Interest:', value: plan.accruedInterest },
                    { label: 'Start Date:', value: plan.startDate },
                    {
                      label: plan.type === 'automation' ? 'Next Debit:' : 'Next Date:',
                      value: plan.maturityOrNextWithdrawal ?? '— (anytime)',
                    },
                    ...(plan.automation
                      ? [{ label: 'Automation:', value: plan.automation }]
                      : []),
                  ]}
                />
              </DetailSection>

              <DetailSection title='Transaction History'>
                <div className='flex flex-col gap-3'>
                  {entries.map((entry, i) => (
                    <div
                      key={i}
                      className='rounded-[10px] border border-[#F1F1F1] p-4'
                    >
                      <div className='flex items-start justify-between gap-4'>
                        <div>
                          <p className='text-sm font-semibold text-foreground'>
                            {entry.type}
                          </p>
                          <p className='mt-0.5 text-xs text-muted-foreground'>
                            {entry.description}
                          </p>
                        </div>
                        <span
                          className={
                            entry.debit
                              ? 'text-sm font-semibold text-destructive'
                              : 'text-sm font-semibold text-brand-700'
                          }
                        >
                          {entry.debit ? `- ${entry.debit}` : `+ ${entry.credit}`}
                        </span>
                      </div>
                      <div className='mt-3 flex items-center justify-between text-xs text-muted-foreground'>
                        <span>{entry.date}</span>
                        <span>Balance: {entry.balance}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </DetailSection>
            </div>
          </div>
        </div>
      )}
    </DetailDrawer>
  )
}
