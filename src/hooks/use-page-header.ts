import { useEffect } from 'react'
import { useAppStore } from '@/stores/app.store'

/**
 * Set the dashboard topbar title/subtitle for the current page.
 * Call it from a page component; it clears on unmount so the topbar
 * falls back to the route-derived label.
 *
 * @example
 * usePageHeader('Wallet Management', 'View and manage all user wallets')
 */
export function usePageHeader(title: string, subtitle?: string) {
  const setPageHeader = useAppStore((s) => s.setPageHeader)

  useEffect(() => {
    setPageHeader({ title, subtitle })
    return () => setPageHeader(null)
  }, [title, subtitle, setPageHeader])
}
