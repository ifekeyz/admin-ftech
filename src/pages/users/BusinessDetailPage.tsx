import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import { SegmentedTabs } from '@/components/common'
import {
  Business360Header,
  BusinessOverviewTab,
  BusinessKycTab,
  BusinessDirectorsTable,
  BusinessWalletsGrid,
  BusinessTransactionsTab,
  getBusinessById,
} from '@/components/business'

const TABS = [
  'Overview',
  'KYC',
  'Directors',
  'Wallets',
  'Transactions',
] as const
type Tab = (typeof TABS)[number]

export default function BusinessDetailPage() {
  const { businessId } = useParams<{ businessId: string }>()
  const [tab, setTab] = useState<Tab>('Overview')

  const business = businessId ? getBusinessById(businessId) : null

  const handleTabChange = (next: Tab) => setTab(next)

  usePageHeader(
    business?.businessName ?? 'Business',
    'Business details, KYC, directors, wallets and transactions',
  )

  if (!business) return <Navigate to='/users/business' replace />

  return (
    <>
      <Helmet>
        <title>{`${business.businessName} · Business Accounts · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        <Business360Header business={business} />

        <div className='flex flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <SegmentedTabs tabs={TABS} active={tab} onChange={handleTabChange} />

          {tab === 'Overview' && (
            <BusinessOverviewTab details={business.details} />
          )}
          {tab === 'KYC' && (
            <BusinessKycTab checklist={business.kycChecklist} />
          )}
          {tab === 'Directors' && (
            <BusinessDirectorsTable directors={business.directors} />
          )}
          {tab === 'Wallets' && (
            <BusinessWalletsGrid wallets={business.wallets} />
          )}
          {tab === 'Transactions' && (
            <BusinessTransactionsTab transactions={business.transactions} />
          )}
        </div>
      </div>
    </>
  )
}
