import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  StatsOverview,
  LoanDelinquency,
  FlaggedAccounts,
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

        <div className='grid grid-cols-1 gap-5 lg:grid-cols-5'>
          <div className='lg:col-span-3'>
            <LoanDelinquency />
          </div>
          <div className='lg:col-span-2'>
            <FlaggedAccounts />
          </div>
        </div>

        <SystemHealth />
      </div>
    </>
  )
}
