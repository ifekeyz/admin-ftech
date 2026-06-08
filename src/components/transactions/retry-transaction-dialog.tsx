import { useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import SuccessIcon from '@/assets/svgs/SuccessIcon'
import OrdersApprovedIcon from '@/assets/svgs/OrdersApprovedIcon'

interface RetryTransactionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

const popupClass = cn(
  'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
  'rounded-[20px] bg-card px-6 py-9 text-center shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
  'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
)

export function RetryTransactionDialog({
  open,
  onOpenChange,
  onConfirm,
}: RetryTransactionDialogProps) {
  const [step, setStep] = useState<'confirm' | 'approval'>('confirm')
  const [wasOpen, setWasOpen] = useState(open)

  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setStep('confirm')
  }

  const handleRetry = () => {
    onConfirm()
    setStep('approval')
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup className={popupClass}>
          {step === 'confirm' ? (
            <>
              <div className='mx-auto mb-5 grid size-16 place-items-center rounded-full bg-brand-500 text-white'>
                <span className='size-8'>
                  <OrdersApprovedIcon />
                </span>
              </div>
              <Dialog.Title className='text-xl font-bold text-foreground'>
                Retry Transaction
              </Dialog.Title>
              <Dialog.Description className='mx-auto mt-2 max-w-80 text-sm font-medium text-muted-foreground'>
                This will attempt to reprocess the failed transaction.
              </Dialog.Description>
              <div className='mt-7 grid grid-cols-2 gap-4'>
                <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                  Cancel
                </Dialog.Close>
                <button
                  type='button'
                  onClick={handleRetry}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Retry
                </button>
              </div>
            </>
          ) : (
            <>
              <div className='mx-auto mb-5 grid size-16 place-items-center rounded-full bg-brand-500 text-white'>
                <span className='size-8'>
                  <SuccessIcon />
                </span>
              </div>
              <Dialog.Title className='text-xl font-bold text-foreground'>
                Retry Transaction
              </Dialog.Title>
              <Dialog.Description className='mx-auto mt-2 max-w-80 text-sm font-medium text-muted-foreground'>
                This action requires secondary approval.
              </Dialog.Description>
              <button
                type='button'
                onClick={() => onOpenChange(false)}
                className='mt-7 w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
              >
                Okay
              </button>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
