import { z } from 'zod'

export const placePndSchema = z
  .object({
    scope: z.enum(['full', 'partial']),
    amount: z.string(),
    reason: z.enum([
      'fraud_suspicion',
      'regulatory_court_order',
      'chargeback_dispute',
      'compliance_aml_edd',
      'customer_request',
    ]),
    reference: z.string(),
  })
  .refine(
    (v) => v.scope === 'full' || Number(v.amount.replace(/[^0-9.]/g, '')) > 0,
    { message: 'Enter a valid lien amount', path: ['amount'] },
  )
  .refine(
    (v) =>
      v.reason !== 'regulatory_court_order' || v.reference.trim().length > 0,
    {
      message: 'A reference is required for regulatory / court order PND',
      path: ['reference'],
    },
  )

export type PlacePndValues = z.infer<typeof placePndSchema>
