import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  StatsOverview,
  CapitalBasePanel,
  CurrencyExposurePanel,
  CustomerActivityPanel,
  TransactionVolumeBreakdown,
  CurrencyVolumePanel,
  RevenueTrendPanel,
  VolumeComparisonPanel,
  RecentTransactions,
  FlaggedTransactions,
} from '@/components/dashboard'

export default function DashboardPage() {
  usePageHeader(
    'Dashboard',
    'Overview of system activity and key operational metrics.',
  )

  return (
    <>
      <Helmet>
        <title>Dashboard · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        <StatsOverview />

        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          <CapitalBasePanel />
          <CurrencyExposurePanel />
          <div className='sm:col-span-2 lg:col-span-1'>
            <CustomerActivityPanel />
          </div>
        </div>

        <RevenueTrendPanel />

        <TransactionVolumeBreakdown />

        <CurrencyVolumePanel />

        <VolumeComparisonPanel />

        <div className='grid grid-cols-1 gap-5 lg:grid-cols-5'>
          <div className='lg:col-span-3'>
            <RecentTransactions />
          </div>
          <div className='lg:col-span-2'>
            <FlaggedTransactions />
          </div>
        </div>
      </div>
    </>
  )
}
