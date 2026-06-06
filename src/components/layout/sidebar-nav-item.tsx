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
          'flex items-center gap-2 rounded-[8px] pr-4 py-1.5 text-base font-semibold transition-colors',
          'outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
          isActive
            ? 'bg-navy-700 text-white'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )
      }
    >
      <span className='w-0.5'>
        <span className='h-7 bg-brand-500 block'></span>
      </span>
      <span className='size-5 shrink-0'>
        <Icon />
      </span>
      <span className='truncate'>{label}</span>
    </NavLink>
  )
}
