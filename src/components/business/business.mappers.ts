import {
  DASH,
  formatDateTime,
  formatRelativeTime,
  formatNaira,
  getInitials,
  maskSensitive,
} from '@/lib/utils'
import { tierLabel, type KycTier } from '@/components/users'
import type { RevokeAccess } from '@/types/user'
import type { BusinessListItem, BusinessUser } from '@/types/business'

export interface BusinessRow {
  id: string
  businessName: string
  ownerName: string
  email: string
  phone: string
  balance: string
  kyc: KycTier
  active: boolean
  blocked: boolean
  revokeAccess: RevokeAccess
  createdAt: string
}

export function mapBusinessToRow(item: BusinessListItem): BusinessRow {
  return {
    id: item.id,
    businessName:
      item.businessName?.trim() || item.fullName?.trim() || item.email,
    ownerName: item.fullName?.trim() || DASH,
    email: item.businessEmail || item.email,
    phone: item.phoneNumber || DASH,
    balance: formatNaira(item.accountBalance),
    kyc: tierLabel(item.kycStage),
    active: item.isBusinessAccountActive,
    blocked: item.isBlockedForTransactions,
    revokeAccess: item.revokeAccess,
    createdAt: formatDateTime(item.createdAt),
  }
}

export interface BusinessDeviceRow {
  platform: string
  trusted: boolean
  lastSeen: string
}

export interface BusinessDetail {
  id: string
  name: string
  initials: string
  email: string
  status: RevokeAccess
  locked: boolean
  active: boolean
  pndBlocked: boolean
  isCompleted: boolean
  isVerified: boolean
  business: {
    legalName: string
    rcNumber: string
    address: string
    contact: string
    email: string
    createdAt: string
  }
  owner: {
    name: string
    phone: string
    bvn: string
    nin: string
  }
  kyc: {
    tier: KycTier
    completed: boolean
    verified: boolean
    photoUrl: string | null
    documentType: string
    documentVerified: boolean
  }
  ngnBalance: string
  devices: BusinessDeviceRow[]
}

function ownerName(user: BusinessUser): string {
  const parts = [user.basicInfo?.firstName, user.basicInfo?.lastName].filter(
    Boolean,
  )
  return parts.length > 0 ? parts.join(' ') : DASH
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
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

export function mapToBusinessDetail(user: BusinessUser): BusinessDetail {
  const biz = user.businessAccountDetails
  const name = biz?.businessName?.trim() || user.email
  const status = user.revokeAccess ?? 'none'
  const pndBlocked = user.isBlockedForTransactions ?? false

  return {
    id: user._id,
    name,
    initials: getInitials(name),
    email: user.email,
    status,
    locked: status !== 'none',
    active: user.isBusinessAccountActive ?? false,
    pndBlocked,
    isCompleted: user.isCompleted,
    isVerified: user.isVerified,
    business: {
      legalName: biz?.businessName || DASH,
      rcNumber: biz?.rcNumber || DASH,
      address: biz?.businessAddress || DASH,
      contact: biz?.businessContact || DASH,
      email: biz?.businessEmail || user.email,
      createdAt: formatDateTime(user.createdAt),
    },
    owner: {
      name: ownerName(user),
      phone: user.basicInfo?.phoneNumber || DASH,
      bvn: maskSensitive(user.basicInfo?.bvn),
      nin: maskSensitive(user.basicInfo?.nin),
    },
    kyc: {
      tier: tierLabel(user.kycStage ?? 'none'),
      completed: user.isCompleted,
      verified: user.isVerified,
      photoUrl: user.facialInfo?.image ?? null,
      documentType: documentTypeLabel(user.kycDocument?.documentType),
      documentVerified: user.kycDocument?.verified ?? false,
    },
    ngnBalance: formatNaira(
      user.businessVirtualAccounts?.find((a) => a.currency === 'NGN')
        ?.accountBalance,
    ),
    devices: (user.devices ?? []).map((d) => ({
      platform: platformLabel(d.platform),
      trusted: d.trusted,
      lastSeen: formatRelativeTime(d.lastLoginAt),
    })),
  }
}
