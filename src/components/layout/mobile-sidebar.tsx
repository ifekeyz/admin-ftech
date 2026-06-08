import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { useAppStore } from '@/stores/app.store'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { Sidebar } from './sidebar'

export function MobileSidebar() {
  const open = useAppStore((s) => s.sidebarOpen)
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen)

  return (
    <Sheet open={open} onOpenChange={setSidebarOpen}>
      <SheetContent
        side='left'
        showCloseButton={false}
        className='w-[284px] max-w-[284px] gap-0 p-0 sm:max-w-[284px]'
      >
        <SheetTitle className='sr-only'>Navigation</SheetTitle>
        <button
          type='button'
          onClick={() => setSidebarOpen(false)}
          aria-label='Close navigation'
          className='absolute top-5 right-4 z-10 grid size-8 place-items-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand-500/40'
        >
          <span className='size-5'>
            <CloseIcon />
          </span>
        </button>
        <Sidebar onNavigate={() => setSidebarOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
