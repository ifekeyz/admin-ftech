import { useNavigate } from 'react-router-dom'
import type { CustomerSummary } from '@/types/savings'

interface Customer360HeaderProps {
  customer: CustomerSummary
  fromProduct?: string
}

export function Customer360Header({ customer, fromProduct }: Customer360HeaderProps) {
  const navigate = useNavigate()

  const tiles = [
    { label: 'Total Savings Balance', value: customer.totalSavingsBalance },
    { label: 'Accrued Interest', value: customer.totalAccruedInterest },
    { label: 'Active Plans', value: customer.activePlans },
    { label: 'KYC Tier', value: `Tier ${customer.kycTier}` },
    { label: 'Joined', value: customer.joinedDate },
  ]

  return (
    <div className='rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='mb-5 flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(fromProduct ? `/savings/products/${fromProduct}` : '/savings')}
          className='text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:text-foreground'
        >
          ← {fromProduct ? 'Product Drill-down' : 'Portfolio Overview'}
        </button>
        <span className='text-muted-foreground'>/</span>
        <span className='text-sm font-semibold text-foreground'>
          {customer.name}
        </span>
      </div>

      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div>
          <h2 className='text-2xl font-bold text-foreground'>{customer.name}</h2>
          <p className='mt-0.5 text-sm text-muted-foreground'>
            ID: {customer.id} · {customer.email}
          </p>
          <div className='mt-2 flex flex-wrap items-center gap-2'>
            {customer.hasRiskFlag && (
              <span className='inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700'>
                Risk Flag
              </span>
            )}
            {customer.hasHoldFlag && (
              <span className='inline-flex items-center rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-700'>
                Hold
              </span>
            )}
            {!customer.hasRiskFlag && !customer.hasHoldFlag && (
              <span className='text-xs text-muted-foreground'>No flags</span>
            )}
          </div>
        </div>
      </div>

      <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5'>
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'
          >
            <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
              {tile.label}
            </span>
            <span className='text-lg font-bold text-foreground'>{tile.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
