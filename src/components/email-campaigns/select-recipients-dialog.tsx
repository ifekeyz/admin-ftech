import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { CustomerPicker } from '@/components/notifications'
import type { NotificationRecipient } from '@/types/customer-notification'

interface SelectRecipientsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selected: NotificationRecipient[]
  onChange: (next: NotificationRecipient[]) => void
}

export function SelectRecipientsDialog({
  open,
  onOpenChange,
  selected,
  onChange,
}: SelectRecipientsDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[520px] -translate-x-1/2 -translate-y-1/2',
            'max-h-[90dvh] overflow-y-auto rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Select recipients
          </Dialog.Title>
          <Dialog.Description className='mt-1 text-center text-sm text-muted-foreground'>
            Search customers and choose who receives this campaign
          </Dialog.Description>

          <div className='mt-6'>
            <CustomerPicker selected={selected} onChange={onChange} />
          </div>

          <button
            type='button'
            onClick={() => onOpenChange(false)}
            className='mt-6 w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            Done{selected.length > 0 ? ` (${selected.length})` : ''}
          </button>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
