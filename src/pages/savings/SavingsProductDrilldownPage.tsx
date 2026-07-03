import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import {
  ProductDrilldownHeader,
  PlanTable,
  PlanDetailDrawer,
} from '@/components/savings'
import {
  PRODUCT_DRILLDOWN_HEADERS,
  PRODUCT_CUSTOMER_ROWS,
  PRODUCT_LABEL,
} from '@/components/savings/savings.data'
import type { PlanRow, SavingsProductId } from '@/types/savings'

export default function SavingsProductDrilldownPage() {
  const { productId } = useParams<{ productId: string }>()
  const [selected, setSelected] = useState<PlanRow | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const header = productId ? PRODUCT_DRILLDOWN_HEADERS[productId] : undefined
  const label = productId
    ? (PRODUCT_LABEL[productId as SavingsProductId] ?? productId)
    : ''

  usePageHeader(label || 'Product', 'Customers holding this savings product')

  if (!header) return <Navigate to='/savings' replace />

  const handleView = (row: PlanRow) => {
    setSelected(row)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>{`${label} · Savings · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <ProductDrilldownHeader data={header} />
        <PlanTable
          rows={PRODUCT_CUSTOMER_ROWS}
          onView={handleView}
          className='flex-1'
        />
      </div>

      <PlanDetailDrawer
        row={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
