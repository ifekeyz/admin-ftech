import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { type CaseActivityItem } from './compliance.data'

interface CaseActivityDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  activity: CaseActivityItem[]
}

export function CaseActivityDialog({
  open,
  onOpenChange,
  activity,
}: CaseActivityDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Case Activity
          </Dialog.Title>

          <ul className='mt-6 flex flex-col gap-3 rounded-[8px] bg-[#F6F6F6] p-5'>
            {activity.map((item) => (
              <li
                key={item.id}
                className='flex gap-2 text-sm text-foreground'
              >
                <span aria-hidden className='text-muted-foreground'>
                  •
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Cancel
            </Dialog.Close>
            <Dialog.Close className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Close
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
