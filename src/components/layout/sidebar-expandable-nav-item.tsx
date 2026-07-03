import { useState } from 'react'
import { NavLink, useMatch } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { NavItem } from './nav-config'

interface SidebarExpandableNavItemProps {
  item: NavItem
  onNavigate?: () => void
}

export function SidebarExpandableNavItem({ item, onNavigate }: SidebarExpandableNavItemProps) {
  const { label, Icon, subLinks } = item
  const isOnSubRoute = !!useMatch({ path: item.to, end: false })
  const [open, setOpen] = useState(isOnSubRoute)

  return (
    <div className='flex flex-col'>
      <button
        type='button'
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'relative flex h-10 w-full items-center gap-2 rounded-[8px] pr-3 py-1.5 text-base font-semibold transition-colors',
          'outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
          isOnSubRoute
            ? 'bg-navy-700 text-white'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground',
        )}
      >
        {isOnSubRoute && (
          <span className='absolute top-1/2 left-0 h-7 w-0.5 -translate-y-1/2 bg-brand-500' />
        )}
        <span className='w-0.5' aria-hidden />
        <span className='size-5 shrink-0'>
          <Icon />
        </span>
        <span className='flex-1 truncate text-left'>{label}</span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && subLinks && (
        <div className='mt-1 ml-7 flex flex-col gap-0.5 border-l border-[#D2D2D2] pl-3'>
          {subLinks.map(({ label: subLabel, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'rounded-[6px] px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40',
                  isActive
                    ? 'bg-navy-50 text-navy-700 font-semibold'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )
              }
            >
              {subLabel}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}
