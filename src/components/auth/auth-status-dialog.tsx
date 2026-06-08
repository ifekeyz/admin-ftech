import { type ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'

interface AuthStatusDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  icon: ReactNode
  title: string
  description: ReactNode
  children?: ReactNode
}

export function AuthStatusDialog({
  open,
  onOpenChange,
  icon,
  title,
  description,
  children,
}: AuthStatusDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-50 bg-black/60 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[494px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[24px] sm:rounded-[36px] bg-card px-8 pt-12 sm:pt-[54px] pb-15 sm:pb-[78px] text-center shadow-[0px_2px_14.6px_0px_#00000063] outline-none',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <div className='mx-auto mb-5 sm:mb-9 grid size-16 sm:size-[88px] place-items-center rounded-full bg-brand-500 text-white'>
            {icon}
          </div>
          <Dialog.Title className='text-xl sm:text-2xl font-bold tracking-[-5%] text-foreground'>
            {title}
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-89 text-[13px] sm:text-base font-semibold leading-relaxed text-muted-foreground'>
            {description}
          </Dialog.Description>
          {children && <div className='mt-7'>{children}</div>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
