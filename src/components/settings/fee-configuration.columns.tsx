import { type ResponsiveColumn } from '@/components/common'
import { type FeeRow } from './settings.data'

export const FEE_COLUMNS: ResponsiveColumn<FeeRow>[] = [
  {
    key: 'transactionType',
    header: 'Transaction Type',
    primary: true,
    render: (r) => r.transactionType,
  },
  { key: 'feeType', header: 'Fee Type', render: (r) => r.feeType },
  { key: 'value', header: 'Value', render: (r) => r.value },
]
