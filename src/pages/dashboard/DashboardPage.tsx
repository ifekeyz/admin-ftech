import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  StatsOverview,
  TransactionVolumeBreakdown,
  RecentTransactions,
  FlaggedTransactions,
  SystemHealth,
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

        <TransactionVolumeBreakdown />

        <div className='grid grid-cols-1 gap-5 lg:grid-cols-5'>
          <div className='lg:col-span-3'>
            <RecentTransactions />
          </div>
          <div className='lg:col-span-2'>
            <FlaggedTransactions />
          </div>
        </div>

        <SystemHealth />
      </div>
    </>
  )
}
