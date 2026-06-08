import { Dialog } from '@base-ui/react/dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { freezeWalletSchema, type FreezeWalletValues } from './wallets.schemas'

interface FreezeWalletDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (values: FreezeWalletValues) => void
}

export function FreezeWalletDialog({
  open,
  onOpenChange,
  onConfirm,
}: FreezeWalletDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FreezeWalletValues>({
    resolver: zodResolver(freezeWalletSchema),
    defaultValues: { reason: '' },
  })

  const submit = (values: FreezeWalletValues) => {
    onConfirm(values)
    reset()
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Freeze Wallet
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='freeze-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason:
              </label>
              <textarea
                id='freeze-reason'
                rows={4}
                aria-invalid={!!errors.reason}
                className='w-full resize-none rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('reason')}
              />
              {errors.reason && (
                <p className='text-xs text-destructive'>{errors.reason.message}</p>
              )}
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                Confirm Freeze
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
