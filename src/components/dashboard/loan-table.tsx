import { ResponsiveTable } from '@/components/common'
import { DASHBOARD_LOAN_COLUMNS } from './loan-table.columns'
import { type LoanRow } from './dashboard.data'

interface LoanTableProps {
  rows: LoanRow[]
}

export function LoanTable({ rows }: LoanTableProps) {
  return (
    <ResponsiveTable
      columns={DASHBOARD_LOAN_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={480}
      cellPadding='px-4 py-3'
      headerClassName='font-normal'
    />
  )
}
