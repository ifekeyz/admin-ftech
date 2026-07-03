import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { ProductDrilldownHeader as ProductDrilldownHeaderType } from '@/types/savings'

interface ProductDrilldownHeaderProps {
  data: ProductDrilldownHeaderType
}

export function ProductDrilldownHeader({ data }: ProductDrilldownHeaderProps) {
  const navigate = useNavigate()

  const tiles = [
    { label: 'Total AUM', value: data.totalAum },
    { label: 'Active Plans', value: data.activePlans.toLocaleString() },
    { label: 'Customers', value: data.customers.toLocaleString() },
    { label: 'Accrued Interest', value: data.accruedInterest },
    {
      label: 'Maturing in Window',
      value:
        typeof data.maturingInWindow === 'number'
          ? data.maturingInWindow.toLocaleString()
          : data.maturingInWindow,
    },
  ]

  return (
    <div className='rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='mb-5 flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back
        </button>
        <span className='text-muted-foreground'>/</span>
        <span className='text-sm font-semibold text-foreground'>{data.label}</span>
      </div>

      <div className='mb-1 flex items-baseline gap-3'>
        <h2 className='text-2xl font-bold text-foreground'>{data.label}</h2>
        <span className='text-sm text-muted-foreground'>{data.type}</span>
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
