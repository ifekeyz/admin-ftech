import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { TestUsers } from '@/components/settings'

export default function TestUsersPage() {
  usePageHeader(
    'Settings',
    'Manage system configuration and operational controls',
  )

  return (
    <>
      <Helmet>
        <title>Test Users · Settings · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col rounded-[16px] bg-card p-5 sm:p-8'>
        <TestUsers />
      </div>
    </>
  )
}
