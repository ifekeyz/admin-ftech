import { z } from 'zod'
import type { VasService, VasTxnStatus } from '@/types/vas'

const numericField = z
  .string()
  .min(1, 'Required')
  .refine((v) => Number(v) > 0, 'Enter a valid number')

export const editFraudRuleSchema = z.object({
  params: z.array(
    z.object({
      key: z.string(),
      label: z.string(),
      unit: z.string(),
      value: numericField,
    }),
  ),
})

export type EditFraudRuleValues = z.infer<typeof editFraudRuleSchema>

export interface VasFilterValues {
  search: string
  service: VasService | 'all'
  status: VasTxnStatus | 'all'
  flaggedOnly: boolean
}

export const EMPTY_VAS_FILTERS: VasFilterValues = {
  search: '',
  service: 'all',
  status: 'all',
  flaggedOnly: false,
}

export interface FraudActionSuccessState {
  title: string
  description: string
}
