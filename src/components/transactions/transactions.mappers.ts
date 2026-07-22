import { format, subDays } from 'date-fns'
import {
  DASH,
  formatNaira,
  formatFullDate,
  formatDateTime,
  formatTime,
  formatRelativeTime,
  formatSlug,
} from '@/lib/utils'
import { tierLabel } from '@/components/users/users.mappers'
import type { Transaction, TransactionListParams } from '@/types/transaction'
import type {
  TransactionRow,
  TransactionDetail,
  TxnStatus,
  DateRangePreset,
} from './transactions.data'

export function dateRangeForPreset(
  preset: DateRangePreset
): Pick<TransactionListParams, 'startDate' | 'endDate'> {
  if (preset === 'all') return {}
  const today = new Date()
  if (preset === 'today') {
    return { startDate: format(today, 'yyyy-MM-dd'), endDate: format(today, 'yyyy-MM-dd') }
  }
  const daysAgo = preset === 'last7' ? 7 : 30
  return {
    startDate: format(subDays(today, daysAgo), 'yyyy-MM-dd'),
    endDate: format(today, 'yyyy-MM-dd'),
  }
}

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
    id: t.transactionObjectId ?? t.transactionId,
    transactionCode: t.transactionId,
    reference: t.reference ?? DASH,
    user: t.user.fullName,
    userEmail: t.user.email,
    amount: formatNaira(t.amount),
    channel: t.transactionType,
    status: normalizeStatus(t.status),
    date: formatFullDate(t.dateOfTransaction),
    time: formatTime(t.dateOfTransaction),
    relativeDate: formatRelativeTime(t.dateOfTransaction),
  }
}

export function mapTransactionToDetail(t: Transaction): TransactionDetail {
  return {
    id: t.transactionObjectId ?? t.transactionId,
    transactionCode: t.transactionId,
    reference: t.reference ?? DASH,
    user: t.user.fullName,
    userEmail: t.user.email,
    userPhone: t.user.phoneNumber || DASH,
    accountType: formatSlug(t.user.accountType),
    kyc: tierLabel(t.user.kycStage),
    amount: formatNaira(t.amount),
    channel: t.transactionType,
    status: normalizeStatus(t.status),
    timestamp: formatDateTime(t.dateOfTransaction),
    description: t.description ?? DASH,
    narration: t.narration ?? DASH,
    disputeNote: t.dispute?.note || DASH,
    flagIssue: t.flagIssue,
  }
}
