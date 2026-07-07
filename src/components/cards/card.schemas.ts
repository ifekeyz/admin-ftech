import { z } from 'zod'
import type {
  CardCurrency,
  CardForm,
  CardStatus,
  OwnerType,
} from '@/types/card'

const amountField = z
  .string()
  .min(1, 'Required')
  .refine((v) => Number(v.replace(/[^0-9.]/g, '')) > 0, 'Enter a valid amount')

export const adjustLimitsSchema = z.object({
  perTransaction: amountField,
  daily: amountField,
  monthly: amountField,
  reason: z.string().min(1, 'A reason is required'),
})

export type AdjustLimitsValues = z.infer<typeof adjustLimitsSchema>

export const ADJUST_LIMITS_FIELDS: {
  key: keyof Omit<AdjustLimitsValues, 'reason'>
  label: string
}[] = [
  { key: 'perTransaction', label: 'Per-transaction limit' },
  { key: 'daily', label: 'Daily limit' },
  { key: 'monthly', label: 'Monthly limit' },
]

export interface CardActionSuccessState {
  title: string
  description: string
}

export interface CardFilterValues {
  search: string
  type: CardCurrency | 'all'
  form: CardForm | 'all'
  status: CardStatus | 'all'
  ownerType: OwnerType | 'all'
  expiringSoon: boolean
}

export const EMPTY_CARD_FILTERS: CardFilterValues = {
  search: '',
  type: 'all',
  form: 'all',
  status: 'all',
  ownerType: 'all',
  expiringSoon: false,
}
