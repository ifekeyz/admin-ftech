import { formatCurrency, formatDateTime, formatSlug } from '@/lib/utils'
import type { FraudLogItem } from '@/types/fraud'

export interface FlaggedRow {
  id: string
  userId: string
  userName: string
  feature: string
  amount: string
  reference: string
  createdAt: string
}

export function mapFraudLogToFlaggedRow(item: FraudLogItem): FlaggedRow {
  return {
    id: item._id,
    userId: item.userId,
    userName: item.user?.fullName?.trim() || 'Unknown user',
    feature: formatSlug(item.feature),
    amount: formatCurrency(item.amount, item.currency),
    reference: item.reference,
    createdAt: formatDateTime(item.createdAt),
  }
}
