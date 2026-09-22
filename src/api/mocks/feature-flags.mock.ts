import type {
  FeatureFlag,
  UpdateFeatureFlagPayload,
} from '@/types/feature-flag'

let featureFlags: FeatureFlag[] = [
  {
    id: 'ff_savings',
    key: 'savings',
    name: 'Savings',
    description:
      'Savings plans, withdrawals and portfolio features for customers.',
    enabled: false,
    updatedAt: '2026-09-01T10:00:00.000Z',
  },
  {
    id: 'ff_loan_module',
    key: 'loan_module',
    name: 'Loan Module',
    description: 'Loan applications and repayment for customers.',
    enabled: true,
    updatedAt: '2026-06-11T08:00:00.000Z',
  },
  {
    id: 'ff_wallet_freeze',
    key: 'wallet_freeze',
    name: 'Wallet Freeze',
    description: 'Allows customers to self-freeze their wallet.',
    enabled: true,
    updatedAt: '2026-05-20T08:00:00.000Z',
  },
  {
    id: 'ff_transaction_reversal',
    key: 'transaction_reversal',
    name: 'Transaction Reversal',
    description: 'Customer-initiated transaction reversal requests.',
    enabled: false,
    updatedAt: '2026-04-02T08:00:00.000Z',
  },
]

export function listFeatureFlagsMock(): FeatureFlag[] {
  return featureFlags
}

export function updateFeatureFlagMock(
  id: string,
  payload: UpdateFeatureFlagPayload,
): FeatureFlag {
  const flag = featureFlags.find((f) => f.id === id)
  if (!flag) throw new Error('Feature flag not found.')

  const updated: FeatureFlag = {
    ...flag,
    enabled: payload.enabled,
    updatedAt: new Date().toISOString(),
  }
  featureFlags = featureFlags.map((f) => (f.id === id ? updated : f))
  return updated
}
