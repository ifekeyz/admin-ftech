import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useIdleTimeout, useMediaQuery } from '@/hooks'
import { useLogout } from '@/hooks'
import { useAppStore } from '@/stores/app.store'
import { IDLE_TIMEOUT_MS, IDLE_WARNING_MS } from '@/lib/constants'
import { SessionExpiringDialog } from '@/components/auth'
import { Sidebar } from './sidebar'
import { MobileSidebar } from './mobile-sidebar'
import { Topbar } from './topbar'

export function DashboardLayout() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)
  const logout = useLogout()

  const { warning, secondsLeft, stayActive } = useIdleTimeout({
    timeoutMs: IDLE_TIMEOUT_MS,
    warningMs: IDLE_WARNING_MS,
    onTimeout: logout,
  })

  useEffect(() => {
    if (isDesktop) setSidebarOpen(false)
  }, [isDesktop, setSidebarOpen])

  return (
    <div className='flex h-svh overflow-hidden bg-muted'>
      <aside className='hidden w-[249px] shrink-0 border-r border-border lg:block'>
        <Sidebar />
      </aside>

      <MobileSidebar />

      <div className='flex min-w-0 flex-1 flex-col'>
        <Topbar />
        <main className='flex flex-1 flex-col overflow-y-auto p-4 sm:p-6'>
          <Outlet />
        </main>
      </div>

      <SessionExpiringDialog
        open={warning}
        onOpenChange={(open) => {
          if (!open) stayActive()
        }}
        onStayLoggedIn={stayActive}
        secondsLeft={secondsLeft}
      />
    </div>
  )
}
