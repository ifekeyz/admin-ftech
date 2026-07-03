import { useNavigate } from 'react-router-dom'
import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { PlanRow } from '@/types/savings'
import { PlanStatusBadge } from './plan-status-badge'

interface PlanDetailDrawerProps {
  row: PlanRow | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PlanDetailDrawer({
  row,
  open,
  onOpenChange,
}: PlanDetailDrawerProps) {
  const navigate = useNavigate()

  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={row ? `Plan ${row.planRef}` : 'Plan details'}
    >
      {row && (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {row.planRef}
                </h2>
                <div className='mt-1 flex items-center gap-2'>
                  {row.product && (
                    <>
                      <span className='text-sm text-muted-foreground'>
                        {row.product}
                      </span>
                      <span className='text-muted-foreground'>·</span>
                    </>
                  )}
                  <PlanStatusBadge status={row.status} />
                </div>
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
                    { label: 'Customer:', value: row.customerName },
                    ...(row.product
                      ? [{ label: 'Product:', value: row.product }]
                      : []),
                    { label: 'Tenor:', value: row.tenor },
                    { label: 'Principal:', value: row.principal },
                    ...(row.currentBalance
                      ? [{ label: 'Current Balance:', value: row.currentBalance }]
                      : []),
                    { label: 'Accrued Interest:', value: row.accruedInterest },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Maturity'>
                <InfoCard
                  rows={[
                    { label: 'Start Date:', value: row.startDate },
                    { label: 'Maturity Date:', value: row.maturityDate },
                    {
                      label: 'Days Left:',
                      value:
                        row.daysLeft <= 0
                          ? `${row.daysLeft}d (overdue)`
                          : `${row.daysLeft}d`,
                      valueClassName:
                        row.daysLeft <= 0
                          ? 'text-destructive'
                          : row.daysLeft <= 7
                            ? 'text-amber-600'
                            : undefined,
                    },
                    { label: 'What Happens:', value: row.maturityAction },
                  ]}
                />
              </DetailSection>
            </div>
          </div>

          <footer className='border-t border-[#F1F1F1] p-6'>
            <button
              type='button'
              onClick={() => navigate(`/savings/customers/${row.customerId}`)}
              className='w-full rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              View full customer profile
            </button>
          </footer>
        </div>
      )}
    </DetailDrawer>
  )
}
