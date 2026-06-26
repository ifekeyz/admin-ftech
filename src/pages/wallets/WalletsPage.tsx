import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Pagination } from '@/components/common'
import {
  WalletsSearch,
  WalletsTable,
  WalletDetailDrawer,
  WALLETS,
  WALLETS_TOTAL,
  WALLETS_PAGE_SIZE,
  getWalletDetail,
  type WalletRow,
  type WalletDetail,
} from '@/components/wallets'

export default function WalletsPage() {
  usePageHeader('Wallet Management', 'View and manage all user wallets')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<WalletDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const rows = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return WALLETS
    return WALLETS.filter(
      (w) =>
        w.name.toLowerCase().includes(term) ||
        w.userId.toLowerCase().includes(term),
    )
  }, [search])

  const totalPages = Math.ceil(WALLETS_TOTAL / WALLETS_PAGE_SIZE)
  const rangeStart = (page - 1) * WALLETS_PAGE_SIZE + 1
  const rangeEnd = rangeStart + Math.min(WALLETS_PAGE_SIZE, rows.length) - 1

  const handleView = (row: WalletRow) => {
    setSelected(getWalletDetail(row))
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Wallets · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-6 rounded-[12px] bg-card p-5 sm:p-6'>
        <WalletsSearch value={search} onChange={setSearch} />
        <WalletsTable rows={rows} onView={handleView} />
        <div className='mt-auto'>
          <Pagination
            page={page}
            totalPages={totalPages}
            rangeLabel={`Showing ${rangeStart}– ${rangeEnd} of ${WALLETS_TOTAL}`}
            onPageChange={setPage}
          />
        </div>
      </div>

      <WalletDetailDrawer
        wallet={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
