import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import RetryIcon from '@/assets/svgs/RetryIcon'

interface UnfreezeWalletDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

export function UnfreezeWalletDialog({
  open,
  onOpenChange,
  onConfirm,
}: UnfreezeWalletDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-9 text-center shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <div className='mx-auto mb-5 grid size-16 place-items-center rounded-full bg-brand-500 text-white'>
            <span className='size-8'>
              <RetryIcon />
            </span>
          </div>
          <Dialog.Title className='text-xl font-bold text-foreground'>
            Unfreeze Account
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-80 text-sm font-medium text-muted-foreground'>
            Are you sure you want to unfreeze this account? By doing this, the
            user will regain access to run transactions.
          </Dialog.Description>

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Cancel
            </Dialog.Close>
            <button
              type='button'
              onClick={onConfirm}
              className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Yes, Unfreeze
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
