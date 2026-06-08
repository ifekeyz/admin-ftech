import { Dialog } from '@base-ui/react/dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { updateContactSchema, type UpdateContactValues } from './users.schemas'

interface UpdateContactDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: UpdateContactValues) => void
  onSendOtp: (email: string) => void
}

export function UpdateContactDialog({
  open,
  onOpenChange,
  onSubmit,
  onSendOtp,
}: UpdateContactDialogProps) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<UpdateContactValues>({
    resolver: zodResolver(updateContactSchema),
    defaultValues: { email: '', phone: '' },
  })

  const fieldClass =
    'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <Dialog.Close
            aria-label='Cancel'
            className='absolute top-5 right-5 grid size-8 place-items-center rounded-full text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
          >
            <span className='size-5'>
              <CloseIcon />
            </span>
          </Dialog.Close>

          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Update Contact Info
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='update-email'
                className='text-sm font-semibold text-foreground'
              >
                Email Address
              </label>
              <input
                id='update-email'
                type='email'
                autoComplete='email'
                placeholder='Enter your email address'
                aria-invalid={!!errors.email}
                className={fieldClass}
                {...register('email')}
              />
              {errors.email && (
                <p className='text-xs text-destructive'>
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='update-phone'
                className='text-sm font-semibold text-foreground'
              >
                New Phone
              </label>
              <input
                id='update-phone'
                type='tel'
                autoComplete='tel'
                placeholder='Enter new phone number'
                aria-invalid={!!errors.phone}
                className={fieldClass}
                {...register('phone')}
              />
              {errors.phone && (
                <p className='text-xs text-destructive'>
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className='mt-2 grid grid-cols-2 gap-4'>
              <button
                type='button'
                onClick={() => onSendOtp(getValues('email'))}
                className='rounded-full border border-[#D2D2D2] bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40'
              >
                Send OTP
              </button>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                Verify &amp; Update
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
