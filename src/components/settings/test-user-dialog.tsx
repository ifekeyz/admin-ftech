import { Dialog } from '@base-ui/react/dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { testUserSchema, type TestUserValues } from './settings.schemas'

interface TestUserDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: TestUserValues) => void
  isSubmitting?: boolean
}

const EMPTY_VALUES: TestUserValues = { email: '', fullName: '' }

const fieldClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

export function TestUserDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
}: TestUserDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TestUserValues>({
    resolver: zodResolver(testUserSchema),
    values: EMPTY_VALUES,
  })

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) reset(EMPTY_VALUES)
        onOpenChange(next)
      }}
    >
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
            Add Test User
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-80 text-center text-sm font-medium text-muted-foreground'>
            This account will get access to features not yet released to the
            public.
          </Dialog.Description>

          <form
            onSubmit={handleSubmit((values) => {
              onSubmit(values)
            })}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='test-user-email'
                className='text-sm font-semibold text-foreground'
              >
                Email Address
              </label>
              <input
                id='test-user-email'
                type='email'
                placeholder='Enter user email address'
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
                htmlFor='test-user-name'
                className='text-sm font-semibold text-foreground'
              >
                Full Name
              </label>
              <input
                id='test-user-name'
                placeholder='Enter user full name'
                aria-invalid={!!errors.fullName}
                className={fieldClass}
                {...register('fullName')}
              />
              {errors.fullName && (
                <p className='text-xs text-destructive'>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div className='mt-2 grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                {isSubmitting ? 'Adding…' : 'Add User'}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
