import {
  formatDayMonth,
  formatNaira,
  formatRelativeTime,
  getInitials,
  maskSensitive,
} from '@/lib/utils'
import type {
  KycStage,
  SummaryDevice,
  SummaryTransaction,
  UserListItem,
  UserSummary,
} from '@/types/user'
import type {
  KycTier,
  TransactionStatus,
  UserDetail,
  UserRow,
} from './users.data'

const DASH = '—'

const TIER_LABEL: Record<KycStage, KycTier> = {
  none: 'None',
  tier1: 'Tier 1',
  tier2: 'Tier 2',
  tier3: 'Tier 3',
}

export function tierLabel(stage: KycStage): KycTier {
  return TIER_LABEL[stage] ?? 'None'
}

function displayName(name: string | null, email: string): string {
  return name?.trim() || email.split('@')[0]
}

function txStatus(status: string): TransactionStatus {
  const s = status.toLowerCase()
  if (s === 'completed' || s === 'success' || s === 'successful') {
    return 'Successful'
  }
  if (s === 'failed' || s === 'declined' || s === 'reversed') return 'Failed'
  return 'Pending'
}

function platformLabel(platform: string): string {
  if (!platform) return 'Device'
  return platform.charAt(0).toUpperCase() + platform.slice(1)
}

export function mapUserToRow(user: UserListItem): UserRow {
  return {
    id: user.id,
    name: displayName(user.fullName, user.email),
    email: user.email,
    phone: user.phoneNumber || DASH,
    kyc: tierLabel(user.kycStage),
    walletBalance: formatNaira(user.ngnAccountBalance),
  }
}

function mapDevice(device: SummaryDevice) {
  return {
    id: device.deviceId,
    name: device.trusted
      ? `${platformLabel(device.platform)} (Trusted)`
      : platformLabel(device.platform),
    lastSeen: formatRelativeTime(device.lastLoginAt),
  }
}

function mapTransaction(tx: SummaryTransaction) {
  return {
    id: tx._id,
    date: formatDayMonth(tx.dateOfTransaction),
    type: tx.transactionType,
    amount: formatNaira(tx.amount),
    status: txStatus(tx.status),
  }
}

export function mapSummaryToDetail(
  user: UserListItem,
  summary: UserSummary
): UserDetail {
  const name = displayName(user.fullName, user.email)
  const { personal, kyc, wallet } = summary
  const status = summary.revokeAccess ?? 'none'
  return {
    id: user.id,
    name,
    initials: getInitials(name),
    status,
    locked: status !== 'none',
    personal: {
      email: personal?.email ?? user.email,
      phone: personal?.phone ?? DASH,
      bvn: maskSensitive(personal?.bvn),
      nin: maskSensitive(personal?.nin),
    },
    kyc: {
      tier: tierLabel(kyc?.kycStage ?? user.kycStage),
      completed: kyc?.isCompleted ?? user.isCompleted,
    },
    wallet: {
      available: formatNaira(wallet?.accountBalance),
      accountName: wallet?.accountName ?? DASH,
      accountNumber: wallet?.accountNumber ?? DASH,
      bankName: wallet?.bankName ?? DASH,
    },
    devices: (summary.devices ?? []).map(mapDevice),
    transactions: (summary.transactionHistory ?? []).map(mapTransaction),
  }
}
