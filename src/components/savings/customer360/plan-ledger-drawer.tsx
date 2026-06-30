import { DetailDrawer, DetailSection } from '@/components/common'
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

            <div className='mt-7'>
              <DetailSection title='Double-entry Ledger'>
                <div className='overflow-x-auto'>
                  <table className='w-full border-collapse text-sm' style={{ minWidth: 560 }}>
                    <thead>
                      <tr className='bg-brand-100 text-left'>
                        <th className='rounded-l-[8px] px-4 py-3 font-bold'>Date</th>
                        <th className='px-4 py-3 font-bold'>Type</th>
                        <th className='px-4 py-3 font-bold'>Description</th>
                        <th className='px-4 py-3 font-bold text-right'>Debit</th>
                        <th className='px-4 py-3 font-bold text-right'>Credit</th>
                        <th className='rounded-r-[8px] px-4 py-3 font-bold text-right'>
                          Balance
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {entries.map((entry, i) => (
                        <tr
                          key={i}
                          className='border-b border-[#F1F1F1] last:border-0'
                        >
                          <td className='px-4 py-3 text-muted-foreground'>
                            {entry.date}
                          </td>
                          <td className='px-4 py-3'>{entry.type}</td>
                          <td className='px-4 py-3 text-muted-foreground'>
                            {entry.description}
                          </td>
                          <td className='px-4 py-3 text-right text-destructive'>
                            {entry.debit ?? '—'}
                          </td>
                          <td className='px-4 py-3 text-right text-brand-700'>
                            {entry.credit ?? '—'}
                          </td>
                          <td className='px-4 py-3 text-right font-medium'>
                            {entry.balance}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </DetailSection>
            </div>
          </div>
        </div>
      )}
    </DetailDrawer>
  )
}
