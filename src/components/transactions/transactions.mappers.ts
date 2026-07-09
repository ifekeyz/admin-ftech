import {
  DASH,
  formatNaira,
  formatFullDate,
  formatDateTime,
  formatTime,
} from '@/lib/utils'
import type { Transaction } from '@/types/transaction'
import type {
  TransactionRow,
  TransactionDetail,
  TxnStatus,
} from './transactions.data'

function normalizeStatus(status: string): TxnStatus {
  const s = status.toLowerCase()
  if (s === 'completed' || s === 'success' || s === 'successful') {
    return 'successful'
  }
  if (s === 'failed' || s === 'declined' || s === 'reversed') return 'failed'
  return 'pending'
}

export function mapTransactionToRow(t: Transaction): TransactionRow {
  return {
    id: t.transactionId,
    reference: t.reference ?? DASH,
    user: t.user.fullName,
    userEmail: t.user.email,
    amount: formatNaira(t.amount),
    channel: t.transactionType,
    status: normalizeStatus(t.status),
    date: formatFullDate(t.dateOfTransaction),
    time: formatTime(t.dateOfTransaction),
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
    status: normalizeStatus(t.status),
    timestamp: formatDateTime(t.dateOfTransaction),
    description: t.description ?? t.narration ?? DASH,
    flagIssue: t.flagIssue,
  }
}
