import type { ProviderBalancesResponse } from '@/types/provider-balance'

export function getProviderBalancesMock(): ProviderBalancesResponse {
  return {
    providers: [
      {
        id: 'flutterwave',
        name: 'Flutterwave',
        balance: 4_820_000.75,
        currency: 'NGN',
      },
      { id: 'prembly', name: 'Prembly', balance: 320_000, currency: 'NGN' },
      { id: 'email', name: 'Email', balance: 145_200, currency: 'NGN' },
      { id: 'sms', name: 'SMS', balance: 86_500, currency: 'NGN' },
    ],
  }
}
