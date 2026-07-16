import {
  DASH,
  formatDateTime,
  formatNaira,
  formatRelativeTime,
  getInitials,
  maskSensitive,
} from '@/lib/utils'
import type {
  KycStage,
  SummaryDevice,
  User,
  UserListItem,
  UserSummary,
} from '@/types/user'
import type { KycTier, UserDetail, UserRow } from './users.data'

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

function fullNameFromBasicInfo(fullUser?: User): string | null {
  const parts = [fullUser?.basicInfo?.firstName, fullUser?.basicInfo?.lastName].filter(
    Boolean
  )
  return parts.length > 0 ? parts.join(' ') : null
}

function platformLabel(platform: string): string {
  if (!platform) return 'Device'
  return platform.charAt(0).toUpperCase() + platform.slice(1)
}

const ACRONYM_WORDS = new Set(['nin', 'bvn', 'id'])

function documentTypeLabel(type?: string): string {
  if (!type) return DASH
  return type
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) =>
      ACRONYM_WORDS.has(word.toLowerCase())
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')
}

export function fallbackListItem(
  userId: string,
  summary?: UserSummary
): UserListItem {
  return {
    id: userId,
    email: summary?.personal?.email ?? '',
    fullName: null,
    phoneNumber: summary?.personal?.phone ?? null,
    ngnAccountBalance: 0,
    isCompleted: summary?.kyc?.isCompleted ?? false,
    kycStage: summary?.kyc?.kycStage ?? 'none',
  }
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

function addressTypeLabel(type?: string): string {
  if (!type) return DASH
  return type.charAt(0).toUpperCase() + type.slice(1)
}

export function mapToUserDetail(
  user: UserListItem,
  fullUser: User | undefined,
  summary: UserSummary
): UserDetail {
  const { personal, kyc, wallet } = summary
  const name = displayName(
    fullNameFromBasicInfo(fullUser) ?? user.fullName,
    personal?.email ?? user.email
  )
  const status = summary.revokeAccess ?? 'none'
  const pndBlocked =
    summary.isBlockedForTransactions ??
    fullUser?.isBlockedForTransactions ??
    false
  return {
    id: user.id,
    name,
    initials: getInitials(name),
    status,
    locked: status !== 'none',
    pndBlocked,
    personal: {
      email: personal?.email ?? user.email,
      phone: personal?.phone ?? DASH,
      bvn: maskSensitive(personal?.bvn),
      nin: maskSensitive(personal?.nin),
      addressType: addressTypeLabel(fullUser?.addressInfo?.type),
      fieldAgent: fullUser?.fieldAgent ?? DASH,
      createdAt: formatDateTime(fullUser?.createdAt),
    },
    kyc: {
      tier: tierLabel(kyc?.kycStage ?? user.kycStage),
      completed: kyc?.isCompleted ?? user.isCompleted,
      verified: fullUser?.isVerified ?? false,
      photoUrl: fullUser?.facialInfo?.image ?? null,
      documentType: documentTypeLabel(fullUser?.kycDocument?.documentType),
      documentVerified: fullUser?.kycDocument?.verified ?? false,
    },
    wallet: {
      available: formatNaira(wallet?.accountBalance),
      accountName: wallet?.accountName ?? DASH,
      accountNumber: wallet?.accountNumber ?? DASH,
      bankName: wallet?.bankName ?? DASH,
    },
    referral: {
      code: fullUser?.referral?.referralCode ?? DASH,
      referredCount: fullUser?.referral?.referredCustomers?.length ?? 0,
      balance: formatNaira(fullUser?.referral?.referralBalance),
    },
    devices: (summary.devices ?? []).map(mapDevice),
  }
}
