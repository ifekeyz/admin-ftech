export type FeatureFlagKey =
  | 'savings'
  | 'loan_module'
  | 'wallet_freeze'
  | 'transaction_reversal'

export interface FeatureFlag {
  id: string
  key: FeatureFlagKey
  name: string
  description: string
  enabled: boolean
  updatedAt: string
}

export interface UpdateFeatureFlagPayload {
  enabled: boolean
}
