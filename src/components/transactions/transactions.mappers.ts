import { DASH, formatNaira, formatFullDate, formatDateTime } from '@/lib/utils'
import type { Transaction } from '@/types/transaction'
import type { TransactionRow, TransactionDetail } from './transactions.data'

export function mapTransactionToRow(t: Transaction): TransactionRow {
  return {
    id: t.transactionId,
    reference: t.reference ?? DASH,
    user: t.user.fullName,
    userEmail: t.user.email,
    amount: formatNaira(t.amount),
    channel: t.transactionType,
    status: t.status,
    date: formatFullDate(t.dateOfTransaction),
  }
}

export function mapTransactionToDetail(t: Transaction): TransactionDetail {
  return {
    id: t.transactionId,
    reference: t.reference ?? DASH,
    user: t.user.fullName,
    userEmail: t.user.email,
    amount: formatNaira(t.amount),
    channel: t.transactionType,
    status: t.status,
    timestamp: formatDateTime(t.dateOfTransaction),
    description: t.description ?? DASH,
  }
}
