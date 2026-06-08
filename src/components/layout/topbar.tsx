import { useLocation } from 'react-router-dom'
import { useAppStore } from '@/stores/app.store'
import MenuIcon from '@/assets/svgs/MenuIcon'
import { Logo } from '@/components/brand/logo'
import { NAV_ITEMS } from './nav-config'

function useFallbackTitle() {
  const { pathname } = useLocation()
  const exact = NAV_ITEMS.find((i) => i.to === pathname)
  if (exact) return exact.label
  const nested = NAV_ITEMS.find(
    (i) => i.to !== '/' && pathname.startsWith(i.to)
  )
  return nested?.label ?? 'Dashboard'
}

export function Topbar() {
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  const pageHeader = useAppStore((s) => s.pageHeader)
  const fallbackTitle = useFallbackTitle()

  const title = pageHeader?.title ?? fallbackTitle
  const subtitle = pageHeader?.subtitle

  return (
    <header className='flex items-center gap-3 border-b border-border bg-card px-4 py-4 sm:px-6 sm:py-5'>
      <button
        type='button'
        onClick={toggleSidebar}
        aria-label='Open navigation'
        className='grid size-9 shrink-0 place-items-center rounded-lg text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40 lg:hidden'
      >
        <span className='size-6'>
          <MenuIcon />
        </span>
      </button>

      <Logo markOnly markClassName='h-8 w-auto' className='shrink-0 lg:hidden' />

      <div className='min-w-0 flex-1'>
        <h1 className='truncate text-xl font-bold tracking-tight text-foreground sm:text-2xl'>
          {title}
        </h1>
        {subtitle && (
          <p className='truncate text-[13px] text-muted-foreground sm:text-sm mt-1'>
            {subtitle}
          </p>
        )}
      </div>

      <span className='shrink-0 bg-[#FCFCFC] rounded-[10px] border border-[#D2D2D2] px-4 py-2 text-[13px] font-medium text-foreground sm:text-sm'>
        Super Admin
      </span>
    </header>
  )
}
