import type { ReactNode } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import SuccessIcon from '@/assets/svgs/SuccessIcon'
import { useFeedbackStore, type SuccessVariant } from '@/stores/feedback.store'

const VARIANT_ICON: Record<SuccessVariant, ReactNode> = {
  default: <SuccessIcon />,
  celebration: <SuccessIcon />,
}

const VARIANT_ICON_BG: Record<SuccessVariant, string> = {
  default: 'bg-brand-500',
  celebration: 'bg-navy-700',
}

export function SuccessModal() {
  const success = useFeedbackStore((s) => s.success)
  const dismiss = useFeedbackStore((s) => s.dismiss)

  const variant = success?.variant ?? 'default'

  const handleAction = () => {
    success?.onAction?.()
    dismiss()
  }

  return (
    <Dialog.Root
      open={success !== null}
      onOpenChange={(open) => !open && dismiss()}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-70 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-70 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-9 text-center shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          {success?.content ?? (
            <>
              <div
                className={cn(
                  'mx-auto mb-6 grid size-16 place-items-center rounded-full text-white',
                  VARIANT_ICON_BG[variant]
                )}
              >
                <span className='size-8'>{VARIANT_ICON[variant]}</span>
              </div>
              <Dialog.Title className='text-xl font-bold text-foreground'>
                {success?.title}
              </Dialog.Title>
              {success?.message && (
                <Dialog.Description className='mx-auto mt-2 max-w-80 text-sm font-medium text-muted-foreground'>
                  {success.message}
                </Dialog.Description>
              )}
              <button
                type='button'
                onClick={handleAction}
                className='mt-7 w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
              >
                {success?.actionLabel ?? 'Done'}
              </button>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
