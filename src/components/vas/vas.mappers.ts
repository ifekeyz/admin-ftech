import { DASH, formatDateTime, formatNaira, formatSlug } from '@/lib/utils'
import { tierLabel } from '@/components/users/users.mappers'
import type { TransactionDetail } from '@/components/transactions'
import type { KycStage } from '@/types/user'
import type { VasTransactionItem } from '@/types/vas'
import type { VasTransactionRow } from './vas.data'

export function mapVasTransactionToRow(
  item: VasTransactionItem
): VasTransactionRow {
  return {
    id: item.transactionObjectId,
    transactionId: item.transactionId,
    userName: item.user.fullName,
    userEmail: item.user.email,
    userId: item.userId,
    type: item.transactionType,
    amount: formatNaira(item.amount),
    status: item.status,
    date: formatDateTime(item.dateOfTransaction),
    flagged: item.flagIssue,
  }
}

export function mapVasTransactionToTransactionDetail(
  item: VasTransactionItem
): TransactionDetail {
  return {
    id: item.transactionObjectId,
    transactionCode: item.transactionId,
    reference: item.reference ?? item.transactionId,
    user: item.user.fullName,
    userEmail: item.user.email,
    userPhone: item.user.phoneNumber || DASH,
    accountType: formatSlug(item.user.accountType),
    kyc: tierLabel(item.user.kycStage as KycStage),
    amount: formatNaira(item.amount),
    channel: item.transactionType,
    status: item.status === 'completed' ? 'successful' : item.status,
    timestamp: formatDateTime(item.dateOfTransaction),
    description: item.description || DASH,
    narration: item.narration || DASH,
    disputeNote: item.dispute?.note || DASH,
    flagIssue: item.flagIssue,
  }
}
