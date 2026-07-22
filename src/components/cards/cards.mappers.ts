import { DASH, formatFullDate, formatDateTime } from '@/lib/utils'
import { tierLabel } from '@/components/users/users.mappers'
import type { KycStage } from '@/types/user'
import type {
  CardApiInfo,
  CardBillingAddress,
  CardDetail,
  CardListItem,
  CardRow,
  CardStatus,
} from '@/types/card'

function maskedPan(card: CardApiInfo): string {
  return card.last4 ? `•••• ${card.last4}` : '•••• ••••'
}

function billingAddress(address: CardBillingAddress | null): string {
  if (!address) return DASH
  const parts = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postalCode,
    address.country,
  ].filter(Boolean)
  return parts.length > 0 ? parts.join(', ') : DASH
}

function expiry(card: CardApiInfo): string {
  if (!card.expiryMonth || !card.expiryYear) return DASH
  return `${card.expiryMonth}/${card.expiryYear.slice(-2)}`
}

export function mapCardToRow(item: CardListItem): CardRow {
  return {
    id: item.card.sudoCardId,
    maskedPan: maskedPan(item.card),
    scheme: item.card.brand,
    cardholder: item.user.fullName || item.fullName,
    ownerId: item.userId,
    currency: item.card.currency,
    form: item.card.type,
    status: item.card.status as CardStatus,
    issuedAt: formatFullDate(item.card.createdAt),
    expiry: expiry(item.card),
  }
}

export function mapToCardDetail(item: CardListItem): CardDetail {
  return {
    ...mapCardToRow(item),
    owner: {
      id: item.userId,
      name: item.user.fullName || item.fullName,
      kycTier: tierLabel(item.user.kycStage as KycStage),
      phone: item.user.phoneNumber || DASH,
      email: item.user.email,
      verified: item.user.isVerified,
    },
    billingAddress: billingAddress(item.card.billingAddress),
    revealedAt: item.card.revealedAt
      ? formatDateTime(item.card.revealedAt)
      : null,
  }
}
