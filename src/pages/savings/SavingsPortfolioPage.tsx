import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  PortfolioKpiStrip,
  PortfolioAlertStrip,
  PortfolioProductsTable,
} from '@/components/savings'
import {
  PORTFOLIO_KPI,
  PORTFOLIO_ALERTS,
  PORTFOLIO_PRODUCTS,
} from '@/components/savings/savings.data'

export default function SavingsPortfolioPage() {
  usePageHeader('Savings', 'Monitor and manage all savings plans')

  return (
    <>
      <Helmet>
        <title>Savings · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <PortfolioAlertStrip alerts={PORTFOLIO_ALERTS} />
        <PortfolioKpiStrip kpi={PORTFOLIO_KPI} />
        <PortfolioProductsTable rows={PORTFOLIO_PRODUCTS} className='flex-1' />
      </div>
    </>
  )
}
