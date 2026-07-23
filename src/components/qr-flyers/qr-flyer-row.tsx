import { Download } from 'lucide-react'
import { cn, formatCurrency, formatDayMonth } from '@/lib/utils'
import {
  accountStatusLabel,
  isFundable,
  useDownloadAccountQrPdf,
} from '@/components/wallets'
import type { WalletAccountEntry } from '@/types/wallet'

interface QrFlyerRowProps {
  account: WalletAccountEntry
}

export function QrFlyerRow({ account }: QrFlyerRowProps) {
  const { download, isGenerating } = useDownloadAccountQrPdf(account)
  const status = accountStatusLabel(account)
  const healthy = isFundable(account)

  return (
    <tr className='border-b border-[#F1F1F1] last:border-0'>
      <td className='px-4 py-4'>
        <div className='flex flex-col gap-0.5'>
          <span className='font-medium text-navy-700'>
            {account.accountName}
          </span>
          <span className='text-xs text-muted-foreground'>
            {account.bankName}
          </span>
        </div>
      </td>
      <td className='px-4 py-4 whitespace-nowrap'>{account.accountNumber}</td>
      <td className='px-4 py-4 whitespace-nowrap'>
        {formatCurrency(account.accountBalance, account.currency)}
      </td>
      <td className='px-4 py-4 whitespace-nowrap'>
        {formatDayMonth(account.createdAt)}
      </td>
      <td className='px-4 py-4 whitespace-nowrap'>
        <span
          className={cn(
            'text-xs font-semibold',
            healthy ? 'text-[#2F9E44]' : 'text-destructive'
          )}
        >
          {status}
        </span>
      </td>
      <td className='px-4 py-4 whitespace-nowrap'>
        <button
          type='button'
          onClick={() => void download()}
          disabled={isGenerating}
          className='inline-flex items-center gap-1.5 rounded-full border border-navy-700 px-3 py-1.5 text-xs font-semibold text-navy-700 outline-none transition-colors hover:bg-navy-700 hover:text-white focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-60'
        >
          <Download className='h-3.5 w-3.5' />
          {isGenerating ? 'Generating…' : 'Download flyer'}
        </button>
      </td>
    </tr>
  )
}
