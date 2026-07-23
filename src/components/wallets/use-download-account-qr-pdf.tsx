import { useState } from 'react'
import { generateQrDataUrl } from '@/lib/qrcode'
import type { WalletAccountEntry } from '@/types/wallet'
import { transferLink } from './wallets.mappers'

/**
 * Generates the "scan to pay" QR + PDF for an account and triggers a download.
 * Lazy-loads `qrcode`/`@react-pdf/renderer` so they stay out of the main bundle.
 */
export function useDownloadAccountQrPdf(account: WalletAccountEntry) {
  const [isGenerating, setIsGenerating] = useState(false)

  const download = async () => {
    setIsGenerating(true)
    try {
      const [{ pdf }, { AccountQrPdf }, qrDataUrl] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./account-qr-pdf'),
        generateQrDataUrl(transferLink(account)),
      ])
      const blob = await pdf(
        <AccountQrPdf account={account} qrDataUrl={qrDataUrl} />
      ).toBlob()

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${account.accountName.trim().replace(/\s+/g, '-')}-scan-to-pay.pdf`
      link.click()
      URL.revokeObjectURL(url)
    } finally {
      setIsGenerating(false)
    }
  }

  return { download, isGenerating }
}
