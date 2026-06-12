import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { WALLET_COLUMNS } from './wallets-table.columns'
import { type WalletRow } from './wallets.data'

interface WalletsTableProps {
  rows: WalletRow[]
  onView: (row: WalletRow) => void
}

export function WalletsTable({ rows, onView }: WalletsTableProps) {
  return (
    <ResponsiveTable
      columns={WALLET_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      renderActions={(row) => (
        <button
          type='button'
          onClick={() => onView(row)}
          className='inline-flex items-center gap-1.5 text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
        >
          <span className='size-5 text-[#031E3C]'>
            <Eye2Icon />
          </span>
          View
        </button>
      )}
    />
  )
}
