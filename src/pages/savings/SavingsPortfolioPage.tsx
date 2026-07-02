import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  PortfolioKpiStrip,
  PortfolioProductsTable,
  PortfolioProductDetailDrawer,
} from '@/components/savings'
import { PORTFOLIO_KPI, PORTFOLIO_PRODUCTS } from '@/components/savings/savings.data'
import type { PortfolioProductRow } from '@/types/savings'

export default function SavingsPortfolioPage() {
  usePageHeader('Savings', 'Track total savings held per product and spot exceptions')
  const [selected, setSelected] = useState<PortfolioProductRow | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleView = (row: PortfolioProductRow) => {
    setSelected(row)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Savings · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <PortfolioKpiStrip kpi={PORTFOLIO_KPI} />
        <PortfolioProductsTable
          rows={PORTFOLIO_PRODUCTS}
          totalCustomers={PORTFOLIO_KPI.activeSavers}
          onView={handleView}
          className='flex-1'
        />
      </div>

      <PortfolioProductDetailDrawer
        row={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
