import { useState } from 'react'
import { Download } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useMediaQuery } from '@/hooks'
import { useDownloadAccountQrPdf } from './use-download-account-qr-pdf'
import type { WalletAccountEntry } from '@/types/wallet'

interface DownloadAccountQrButtonProps {
  account: WalletAccountEntry
  className?: string
}

export function DownloadAccountQrButton({
  account,
  className,
}: DownloadAccountQrButtonProps) {
  const supportsHover = useMediaQuery('(hover: hover)')
  const { download, isGenerating } = useDownloadAccountQrPdf(account)
  const [isExpanded, setIsExpanded] = useState(false)

  const handleClick = () => {
    if (!supportsHover && !isExpanded) {
      setIsExpanded(true)
      return
    }
    void download().finally(() => setIsExpanded(false))
  }

  return (
    <button
      type='button'
      onClick={handleClick}
      onBlur={() => setIsExpanded(false)}
      disabled={isGenerating}
      aria-label='Download scan-to-pay QR flyer as PDF'
      title='Download scan-to-pay QR flyer'
      className={cn(
        'group absolute top-3 right-3 z-10 flex h-9 items-center overflow-hidden rounded-full bg-navy-700 text-white shadow-md outline-none transition-[max-width] duration-300 ease-out hover:max-w-44 focus-visible:max-w-44 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-70',
        isExpanded ? 'max-w-44' : 'max-w-9',
        className,
      )}
    >
      <span className='flex h-9 w-9 shrink-0 items-center justify-center'>
        <Download className='h-4 w-4' />
      </span>
      <span className='shrink-0 pr-4 text-sm font-semibold whitespace-nowrap'>
        {isGenerating ? 'Generating…' : 'Download flyer'}
      </span>
    </button>
  )
}
