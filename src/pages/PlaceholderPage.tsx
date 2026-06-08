import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '@/components/layout'

export default function PlaceholderPage() {
  const { pathname } = useLocation()
  const label =
    NAV_ITEMS.find((i) => i.to === pathname)?.label ??
    NAV_ITEMS.find((i) => i.to !== '/' && pathname.startsWith(i.to))?.label ??
    'Dashboard'

  return (
    <div className='grid min-h-[60vh] place-items-center rounded-2xl bg-card ring-1 ring-foreground/10'>
      <div className='text-center'>
        <p className='text-lg font-bold text-foreground'>{label}</p>
        <p className='mt-1 text-sm text-muted-foreground'>
          This page is coming soon.
        </p>
      </div>
    </div>
  )
}
