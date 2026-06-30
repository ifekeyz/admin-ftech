import { Logo } from '@/components/brand/logo'
import { cn, getInitials } from '@/lib/utils'
import { useAuthStore } from '@/stores/auth.store'
import { NAV_SECTIONS } from './nav-config'
import { SidebarNavItem } from './sidebar-nav-item'
import { SidebarExpandableNavItem } from './sidebar-expandable-nav-item'
import { UserChip } from './user-chip'

interface SidebarProps {
  onNavigate?: () => void
  className?: string
}

export function Sidebar({ onNavigate, className }: SidebarProps) {
  const admin = useAuthStore((s) => s.admin)
  const name = admin?.fullName ?? 'Admin'

  return (
    <div className={cn('flex h-full flex-col bg-card', className)}>
      <div className='mx-5 sm:mx-8 pt-5 pb-4 border-b border-[#D2D2D2] mb-10'>
        <Logo
          markClassName='h-7 sm:h-8 w-auto'
          wordmarkClassName='text-foreground text-xl sm:text-[26px]'
        />
      </div>

      <nav className='flex-1 overflow-y-auto px-4 pb-4'>
        {NAV_SECTIONS.map((section, index) => (
          <div key={index}>
            {index > 0 && <div className='my-4 border-t border-[#D2D2D2]' />}
            <div className='flex flex-col gap-2.5'>
              {section.map((item) =>
                item.subLinks ? (
                  <SidebarExpandableNavItem
                    key={item.to}
                    item={item}
                    onNavigate={onNavigate}
                  />
                ) : (
                  <SidebarNavItem
                    key={item.to}
                    item={item}
                    onNavigate={onNavigate}
                  />
                ),
              )}
            </div>
          </div>
        ))}
      </nav>

      <div className='border-t border-[#D2D2D2] p-3 sm:p-5 sm:pt-4'>
        <UserChip name={name} initials={getInitials(name)} />
      </div>
    </div>
  )
}
