import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, UserRound } from 'lucide-react'
import { useAppStore } from '@/stores/app.store'
import { useAuthStore } from '@/stores/auth.store'
import { useLogout } from '@/hooks'
import { ROLE_LABEL } from '@/lib/admin-labels'
import MenuIcon from '@/assets/svgs/MenuIcon'
import { Logo } from '@/components/brand/logo'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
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
  const admin = useAuthStore((s) => s.admin)
  const logout = useLogout()
  const navigate = useNavigate()

  const title = pageHeader?.title ?? fallbackTitle
  const subtitle = pageHeader?.subtitle
  const roleLabel = admin ? ROLE_LABEL[admin.role] : 'Admin'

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

      <DropdownMenu>
        <DropdownMenuTrigger className='group flex shrink-0 items-center gap-1.5 rounded-[10px] border border-[#D2D2D2] bg-[#FCFCFC] px-4 py-2 text-[13px] font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40 data-popup-open:bg-muted sm:text-sm'>
          {roleLabel}
          <ChevronDown className='size-4 text-muted-foreground transition-transform group-data-popup-open:rotate-180' />
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' sideOffset={8} className='w-56'>
          {admin && (
            <>
              <DropdownMenuGroup>
                <DropdownMenuLabel className='flex flex-col gap-0.5 py-1.5'>
                  <span className='truncate text-sm font-semibold text-foreground'>
                    {admin.fullName}
                  </span>
                  <span className='truncate text-xs font-normal text-muted-foreground'>
                    {admin.email}
                  </span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuItem onClick={() => navigate('/profile')}>
            <UserRound />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem variant='destructive' onClick={logout}>
            <LogOut />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
