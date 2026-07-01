import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import type { NavItem } from './nav-config'

interface SidebarNavItemProps {
  item: NavItem
  onNavigate?: () => void
}

export function SidebarNavItem({ item, onNavigate }: SidebarNavItemProps) {
  const { label, to, Icon, end } = item
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'relative flex items-center gap-2 rounded-[8px] pr-4 py-1.5 text-base font-semibold transition-colors h-10',
          'outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
          isActive
            ? 'bg-navy-700 text-white'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className='absolute top-1/2 left-0 h-7 w-0.5 -translate-y-1/2 bg-brand-500' />
          )}
          <span className='w-0.5' aria-hidden />
          <span className='size-5 shrink-0'>
            <Icon />
          </span>
          <span className='truncate'>{label}</span>
        </>
      )}
    </NavLink>
  )
}
