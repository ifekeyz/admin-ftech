import { getInitials } from '@/lib/utils'
import type { User } from '@/types/user'
import type { KycStatus, UserRow, UserDetail } from './users.data'

const DASH = '—'

const TIER_LABEL: Record<string, string> = {
  tier1: 'Tier 1',
  tier2: 'Tier 2',
  tier3: 'Tier 3',
}

export function fullName(user: User): string {
  const name = [user.basicInfo?.firstName, user.basicInfo?.lastName]
    .filter(Boolean)
    .join(' ')
    .trim()
  return name || user.email.split('@')[0]
}

export function kycStatusOf(user: User): KycStatus {
  return user.isVerified ? 'Verified' : 'Pending'
}

export function tierLabel(user: User): string {
  return user.kycStage ? TIER_LABEL[user.kycStage] ?? DASH : DASH
}

export function mapUserToRow(user: User): UserRow {
  return {
    id: user._id,
    name: fullName(user),
    email: user.email,
    phone: user.basicInfo?.phoneNumber ?? DASH,
    kyc: kycStatusOf(user),
    walletBalance: DASH,
  }
}

export function mapUserToDetail(user: User): UserDetail {
  const name = fullName(user)
  const nin =
    user.identityInfo?.type === 'NIN'
      ? user.identityInfo.document ?? DASH
      : DASH

  return {
    id: user._id,
    name,
    initials: getInitials(name),
    locked: user.transactionalPin?.isBlocked ?? false,
    personal: {
      email: user.email,
      phone: user.basicInfo?.phoneNumber ?? DASH,
      bvn: user.basicInfo?.bvn ?? user.identityInfo?.bvn ?? DASH,
      nin,
    },
    kyc: { status: kycStatusOf(user), tier: tierLabel(user) },
    wallet: { available: DASH, ledger: DASH },
    devices: [],
    transactions: [],
  }
}
