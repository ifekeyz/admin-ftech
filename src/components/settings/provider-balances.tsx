import { useProviderBalances } from '@/hooks'
import { EmptyState, ErrorState, LoadingState } from '@/components/common'
import { ProviderBalanceCard } from './provider-balance-card'

export function ProviderBalances() {
  const { data, isLoading, isError, error, refetch } = useProviderBalances()
  const providers = data?.providers ?? []

  if (isError || isLoading || providers.length === 0) {
    return (
      <div className='rounded-[16px] bg-card p-5 sm:p-8'>
        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState label='Loading provider balances…' />
        ) : (
          <EmptyState title='No provider balances available' />
        )}
      </div>
    )
  }

  return (
    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
      {providers.map((provider) => (
        <ProviderBalanceCard key={provider.id} provider={provider} />
      ))}
    </div>
  )
}
