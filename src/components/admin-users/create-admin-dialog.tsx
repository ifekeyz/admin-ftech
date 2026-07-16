import { Dialog } from '@base-ui/react/dialog'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { InlineError } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ADMIN_ROLE_OPTIONS } from './admin-users.data'
import {
  createAdminSchema,
  type CreateAdminValues,
} from './admin-users.schemas'

interface CreateAdminDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (values: CreateAdminValues) => void
  isSubmitting?: boolean
  error?: unknown
}

const inputClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
const triggerClass =
  'h-12! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

const DEFAULT_VALUES: CreateAdminValues = {
  fullName: '',
  email: '',
  password: '',
  role: '',
}

export function CreateAdminDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
  error,
}: CreateAdminDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateAdminValues>({
    resolver: zodResolver(createAdminSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const submit = (values: CreateAdminValues) => {
    onSubmit(values)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) reset(DEFAULT_VALUES)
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
            Create New Admin
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <InlineError error={error} />

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='admin-name'
                className='text-sm font-semibold text-foreground'
              >
                Full Name:
              </label>
              <input
                id='admin-name'
                placeholder='e.g John Doe'
                aria-invalid={!!errors.fullName}
                className={inputClass}
                {...register('fullName')}
              />
              {errors.fullName && (
                <p className='text-xs text-destructive'>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='admin-email'
                className='text-sm font-semibold text-foreground'
              >
                Email Address:
              </label>
              <input
                id='admin-email'
                type='email'
                placeholder='e.g johndoe@gmail.com'
                aria-invalid={!!errors.email}
                className={inputClass}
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
                htmlFor='admin-password'
                className='text-sm font-semibold text-foreground'
              >
                Password:
              </label>
              <input
                id='admin-password'
                type='password'
                placeholder='Enter a temporary password'
                aria-invalid={!!errors.password}
                className={inputClass}
                {...register('password')}
              />
              {errors.password && (
                <p className='text-xs text-destructive'>
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-foreground'>
                Role:
              </label>
              <Controller
                control={control}
                name='role'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      aria-invalid={!!errors.role}
                      className={triggerClass}
                    >
                      <SelectValue placeholder='Select Role' />
                    </SelectTrigger>
                    <SelectContent>
                      {ADMIN_ROLE_OPTIONS.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.role && (
                <p className='text-xs text-destructive'>
                  {errors.role.message}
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
                {isSubmitting ? 'Creating…' : 'Create Admin'}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
