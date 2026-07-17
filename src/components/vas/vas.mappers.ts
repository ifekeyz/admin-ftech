import { formatDateTime, formatNaira } from '@/lib/utils'
import type { TransactionDetail } from '@/components/transactions'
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
    reference: item.reference ?? item.transactionId,
    user: item.user.fullName,
    userEmail: item.user.email,
    amount: formatNaira(item.amount),
    channel: item.transactionType,
    status: item.status === 'completed' ? 'successful' : item.status,
    timestamp: formatDateTime(item.dateOfTransaction),
    description: item.narration
      ? `${item.description} — ${item.narration}`
      : item.description,
    flagIssue: item.flagIssue,
  }
}
