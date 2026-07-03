import { useNavigate } from 'react-router-dom'
import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { PortfolioProductRow } from '@/types/savings'

interface PortfolioProductDetailDrawerProps {
  row: PortfolioProductRow | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PortfolioProductDetailDrawer({
  row,
  open,
  onOpenChange,
}: PortfolioProductDetailDrawerProps) {
  const navigate = useNavigate()

  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={row ? row.label : 'Product details'}
    >
      {row && (
        <div className='flex h-full flex-col'>
          <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {row.label}
                </h2>
                <p className='mt-1 text-sm text-muted-foreground'>{row.type}</p>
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
              <DetailSection title='Totals'>
                <InfoCard
                  rows={[
                    { label: 'Total AUM:', value: row.totalAum },
                    { label: '% of AUM:', value: row.percentOfAum },
                    { label: 'Accrued Interest:', value: row.accruedInterest },
                    { label: 'Avg Balance:', value: row.avgBalance },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Customers'>
                <InfoCard
                  rows={[
                    { label: 'Active Plans:', value: row.activePlans.toLocaleString() },
                    { label: 'Customers:', value: row.customers.toLocaleString() },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Maturing Soon'>
                <InfoCard
                  rows={[
                    {
                      label: 'Plans Maturing:',
                      value:
                        typeof row.maturingInWindow === 'number'
                          ? row.maturingInWindow.toLocaleString()
                          : row.maturingInWindow,
                    },
                    { label: 'Value Maturing:', value: row.valueMaturingInWindow },
                  ]}
                />
              </DetailSection>
            </div>
          </div>

          <footer className='border-t border-[#F1F1F1] p-6'>
            <button
              type='button'
              onClick={() => navigate(`/savings/products/${row.productId}`)}
              className='w-full rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              View full product page
            </button>
          </footer>
        </div>
      )}
    </DetailDrawer>
  )
}
