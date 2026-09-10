import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'
import { InlineError } from './inline-error'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface ConfirmActionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  destructive?: boolean
  isPending?: boolean

  error?: unknown
  onConfirm: () => void
}

export function ConfirmActionDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  destructive = false,
  isPending = false,
  error,
  onConfirm,
}: ConfirmActionDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-9 text-center shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <div
            className={cn(
              'mx-auto mb-6 grid size-16 place-items-center rounded-full',
              destructive
                ? 'bg-destructive/10 text-destructive'
                : 'bg-brand-500/15 text-brand-600',
            )}
          >
            <span className='size-8'>
              <WarningIcon />
            </span>
          </div>
          <Dialog.Title className='text-xl font-bold text-foreground'>
            {title}
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-80 text-sm font-medium text-muted-foreground'>
            {description}
          </Dialog.Description>

          {error != null && (
            <InlineError error={error} className='mt-4 text-left' />
          )}

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <button
              type='button'
              onClick={() => onOpenChange(false)}
              disabled={isPending}
              className='rounded-full border border-[#D2D2D2] bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:opacity-60'
            >
              Cancel
            </button>
            <button
              type='button'
              onClick={onConfirm}
              disabled={isPending}
              className={cn(
                'inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white outline-none transition-colors focus-visible:ring-2 disabled:opacity-60',
                destructive
                  ? 'bg-destructive hover:bg-destructive/90 focus-visible:ring-destructive/40'
                  : 'bg-navy-700 hover:bg-navy-600 focus-visible:ring-navy-700/40',
              )}
            >
              {isPending && <Spinner className='size-4' />}
              {confirmLabel}
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
