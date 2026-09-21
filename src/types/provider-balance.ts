export interface ProviderBalance {
  id: string
  name: string
  balance: number | null
  currency: string
}

export interface ProviderBalancesResponse {
  providers: ProviderBalance[]
}
