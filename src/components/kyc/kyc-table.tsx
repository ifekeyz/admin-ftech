import { ResponsiveTable } from '@/components/common'
import { KYC_COLUMNS } from './kyc-table.columns'
import { type KycRow } from './kyc.data'

interface KycTableProps {
  rows: KycRow[]
  onReview: (row: KycRow) => void
}

export function KycTable({ rows, onReview }: KycTableProps) {
  return (
    <ResponsiveTable
      columns={KYC_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      actionHeader='Action'
      renderActions={(row) => (
        <button
          type='button'
          onClick={() => onReview(row)}
          className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
        >
          Review
        </button>
      )}
    />
  )
}
