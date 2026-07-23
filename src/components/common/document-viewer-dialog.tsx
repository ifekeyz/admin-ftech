import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'

export interface ViewableDocument {
  id: string
  label: string
  image?: string
}

interface DocumentViewerDialogProps {
  document: ViewableDocument | null
  onOpenChange: (open: boolean) => void
}

export function DocumentViewerDialog({
  document,
  onOpenChange,
}: DocumentViewerDialogProps) {
  return (
    <Dialog.Root open={document !== null} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 flex w-[calc(100%-2rem)] max-w-130 -translate-x-1/2 -translate-y-1/2 flex-col',
            'max-h-[90dvh] rounded-[20px] bg-card px-6 py-8 text-center shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='shrink-0 text-xl font-bold text-foreground'>
            {document?.label}
          </Dialog.Title>

          <div className='mt-6 min-h-0 flex-1 overflow-y-auto'>
            {document?.image ? (
              <img
                src={document.image}
                alt={document.label}
                className='h-auto max-h-[55vh] w-full object-contain'
              />
            ) : (
              <div className='grid aspect-video place-items-center rounded-[12px] border border-[#E5E5E5] bg-[#F6F6F6] px-6 text-center'>
                <p className='text-sm text-muted-foreground'>
                  Document preview unavailable.
                </p>
              </div>
            )}
          </div>

          <Dialog.Close className='mt-7 mx-auto shrink-0 w-full max-w-55 rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'>
            Close
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
