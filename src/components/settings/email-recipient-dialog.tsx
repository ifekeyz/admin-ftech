import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { AdminNotification } from '@/types/admin-notification'
import {
  ADMIN_NOTIFICATION_PURPOSES,
  ADMIN_NOTIFICATION_PURPOSE_LABEL,
} from './email-settings.data'
import {
  emailRecipientSchema,
  type EmailRecipientValues,
} from './settings.schemas'

interface EmailRecipientDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  recipient: AdminNotification | null
  onSubmit: (values: EmailRecipientValues) => void
  isSubmitting?: boolean
}

const EMPTY_VALUES: EmailRecipientValues = {
  email: '',
  fullName: '',
  purpose: 'kyc-submission',
  isActive: true,
}

const fieldClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

export function EmailRecipientDialog({
  open,
  onOpenChange,
  recipient,
  onSubmit,
  isSubmitting = false,
}: EmailRecipientDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailRecipientValues>({
    resolver: zodResolver(emailRecipientSchema),
    values: recipient
      ? {
          email: recipient.email,
          fullName: recipient.fullName,
          purpose: recipient.purpose,
          isActive: recipient.isActive,
        }
      : EMPTY_VALUES,
  })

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
            {recipient ? 'Edit Recipient' : 'Add Recipient'}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='recipient-email'
                className='text-sm font-semibold text-foreground'
              >
                Email Address
              </label>
              <input
                id='recipient-email'
                type='email'
                placeholder='Enter recipient email address'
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
                htmlFor='recipient-name'
                className='text-sm font-semibold text-foreground'
              >
                Full Name
              </label>
              <input
                id='recipient-name'
                placeholder='Enter recipient full name'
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

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='recipient-purpose'
                className='text-sm font-semibold text-foreground'
              >
                Purpose
              </label>
              <Controller
                control={control}
                name='purpose'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id='recipient-purpose'
                      aria-label='Purpose'
                      className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue>
                        {(value: string | null) =>
                          value
                            ? ADMIN_NOTIFICATION_PURPOSE_LABEL[
                                value as keyof typeof ADMIN_NOTIFICATION_PURPOSE_LABEL
                              ]
                            : 'Select purpose'
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {ADMIN_NOTIFICATION_PURPOSES.map((purpose) => (
                        <SelectItem key={purpose} value={purpose}>
                          {ADMIN_NOTIFICATION_PURPOSE_LABEL[purpose]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.purpose && (
                <p className='text-xs text-destructive'>
                  {errors.purpose.message}
                </p>
              )}
            </div>

            <Controller
              control={control}
              name='isActive'
              render={({ field }) => (
                <div className='flex items-center justify-between rounded-[10px] bg-[#F6F6F6] px-4 py-3.5'>
                  <span className='text-sm font-semibold text-foreground'>
                    Active
                  </span>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    aria-label='Recipient active'
                  />
                </div>
              )}
            />

            <div className='mt-2 grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                {isSubmitting
                  ? 'Saving…'
                  : recipient
                    ? 'Save Changes'
                    : 'Add Recipient'}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
