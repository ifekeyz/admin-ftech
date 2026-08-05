import type {
  CardActivityResult,
  CardChannel,
  CardCurrency,
  CardLimits,
  CardStatus,
} from '@/types/card'

export const CARD_CURRENCIES: CardCurrency[] = ['USD', 'NGN', 'GBP', 'EUR']

export const DISABLED_CARD_CURRENCIES: CardCurrency[] = ['GBP', 'EUR']

export const CARD_STATUS_LABELS: Record<CardStatus, string> = {
  inactive: 'Inactive',
  active: 'Active',
  frozen: 'Frozen',
  blocked: 'Blocked',
  lost_stolen: 'Lost/Stolen',
  expired: 'Expired',
  terminated: 'Terminated',
}

export const CARD_STATUS_BADGE_STYLES: Record<CardStatus, string> = {
  inactive: 'bg-slate-100 text-slate-700',
  active: 'bg-green-100 text-green-700',
  frozen: 'bg-amber-100 text-amber-700',
  blocked: 'bg-destructive/10 text-destructive',
  lost_stolen: 'bg-red-100 text-red-700',
  expired: 'bg-slate-100 text-slate-500',
  terminated: 'bg-slate-200 text-slate-600',
}

export const CARD_CHANNEL_LABELS: Record<CardChannel, string> = {
  atm: 'ATM',
  pos: 'POS',
  web: 'Web',
  international: 'International',
}

export const DEFAULT_CARD_CHANNELS: CardLimits['channels'] = {
  atm: true,
  pos: true,
  web: true,
  international: true,
}

export const CARD_ACTIVITY_RESULT_LABELS: Record<CardActivityResult, string> = {
  approved: 'Approved',
  success: 'Success',
  applied: 'Applied',
  declined: 'Declined',
}

export const CARD_ACTIVITY_RESULT_STYLES: Record<CardActivityResult, string> = {
  approved: 'text-green-700',
  success: 'text-green-700',
  applied: 'text-blue-700',
  declined: 'text-destructive',
}
