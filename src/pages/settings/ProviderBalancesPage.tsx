import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { ProviderBalances } from '@/components/settings'

export default function ProviderBalancesPage() {
  usePageHeader(
    'Provider Balances',
    'Current balances with our external service providers.',
  )

  return (
    <>
      <Helmet>
        <title>Provider Balances · Settings · Dasamonie</title>
      </Helmet>

      <ProviderBalances />
    </>
  )
}
