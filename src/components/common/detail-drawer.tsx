import { type PointerEvent, type ReactNode, useEffect, useRef } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { useMediaQuery } from '@/hooks'
import { cn } from '@/lib/utils'

interface DetailDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  children: ReactNode
}

const DRAG_TRANSITION = 'transform 0.35s cubic-bezier(0.32, 0.72, 0, 1)'
const DRAG_TRANSITION_MS = 350
const DISMISS_VELOCITY = 0.4
const DISMISS_DISTANCE_RATIO = 0.25

export function DetailDrawer({
  open,
  onOpenChange,
  title,
  children,
}: DetailDrawerProps) {
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const contentRef = useRef<HTMLDivElement>(null)
  const startY = useRef<number | null>(null)
  const startTime = useRef(0)
  const offset = useRef(0)

  useEffect(() => {
    if (open && contentRef.current) {
      contentRef.current.style.transition = ''
      contentRef.current.style.transform = ''
    }
  }, [open])

  const setTransform = (y: number) => {
    if (contentRef.current) {
      contentRef.current.style.transform = y > 0 ? `translateY(${y}px)` : ''
    }
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startY.current = e.clientY
    startTime.current = Date.now()
    offset.current = 0
    e.currentTarget.setPointerCapture(e.pointerId)
    if (contentRef.current) contentRef.current.style.transition = 'none'
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return
    offset.current = Math.max(0, e.clientY - startY.current)
    setTransform(offset.current)
  }

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startY.current === null) return
    e.currentTarget.releasePointerCapture(e.pointerId)

    const el = contentRef.current
    const dragged = offset.current
    const elapsed = Date.now() - startTime.current
    startY.current = null
    if (!el) return

    const velocity = elapsed > 0 ? dragged / elapsed : 0
    const height = el.getBoundingClientRect().height
    const shouldDismiss =
      dragged > 0 &&
      (velocity > DISMISS_VELOCITY || dragged > height * DISMISS_DISTANCE_RATIO)

    el.style.transition = DRAG_TRANSITION
    if (shouldDismiss) {
      el.style.transform = 'translateY(100%)'
      window.setTimeout(() => onOpenChange(false), DRAG_TRANSITION_MS)
    } else {
      el.style.transform = ''
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        ref={contentRef}
        side={isDesktop ? 'right' : 'bottom'}
        showCloseButton={false}
        className={cn(
          'gap-0 overflow-hidden p-0',
          isDesktop
            ? 'w-full sm:max-w-120.75!'
            : 'h-[90dvh] max-h-[90dvh] rounded-t-[20px] pb-[env(safe-area-inset-bottom)]',
        )}
      >
        <SheetTitle className='sr-only'>{title}</SheetTitle>
        {!isDesktop && (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-hidden
            className='absolute top-0 left-1/2 z-10 flex h-7 w-24 -translate-x-1/2 cursor-grab touch-none items-center justify-center active:cursor-grabbing'
          >
            <span className='h-1.5 w-10 rounded-full bg-[#D2D2D2]' />
          </div>
        )}
        <div className='flex min-h-0 flex-1 flex-col *:min-h-0'>{children}</div>
      </SheetContent>
    </Sheet>
  )
}
