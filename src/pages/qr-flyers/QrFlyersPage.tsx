import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { QrFlyersTable, QR_FLYER_ACCOUNTS } from '@/components/qr-flyers'

export default function QrFlyersPage() {
  usePageHeader(
    'QR Flyers',
    'Generate and download printable "scan to pay" QR flyers for any account'
  )

  const [search, setSearch] = useState('')

  const accounts = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return QR_FLYER_ACCOUNTS
    return QR_FLYER_ACCOUNTS.filter(
      (account) =>
        account.accountName.toLowerCase().includes(term) ||
        account.accountNumber.includes(term) ||
        account.bankName.toLowerCase().includes(term)
    )
  }, [search])

  return (
    <>
      <Helmet>
        <title>QR Flyers · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5 rounded-[12px] bg-card p-5 sm:p-6'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Search</h2>
          <div className='relative max-w-md'>
            <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-black'>
              <span className='size-5'>
                <SearchIcon />
              </span>
            </span>
            <input
              type='search'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search by business name, bank, or account number'
              className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-4 pl-13 text-sm outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
            />
          </div>
        </div>

        <QrFlyersTable accounts={accounts} className='flex-1' />
      </div>
    </>
  )
}
