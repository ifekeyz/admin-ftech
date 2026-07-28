import { useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { SegmentToggle } from '@/components/common'
import { CustomerPicker } from './customer-picker'
import {
  sendNotificationSchema,
  type SendNotificationValues,
} from './customer-notifications.schemas'
import type {
  NotificationAudience,
  NotificationRecipient,
} from '@/types/customer-notification'

const AUDIENCE_OPTIONS: { value: NotificationAudience; label: string }[] = [
  { value: 'all', label: 'All Customers' },
  { value: 'selected', label: 'Select Customers' },
]

const DEFAULT_VALUES: SendNotificationValues = {
  title: '',
  body: '',
  audience: 'all',
  recipientIds: [],
}

interface NewNotificationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (
    values: SendNotificationValues,
    recipients: NotificationRecipient[],
  ) => void
  isSubmitting?: boolean
}

export function NewNotificationDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
}: NewNotificationDialogProps) {
  const [recipients, setRecipients] = useState<NotificationRecipient[]>([])

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<SendNotificationValues>({
    resolver: zodResolver(sendNotificationSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const audience = useWatch({ control, name: 'audience' })

  const submit = (values: SendNotificationValues) => {
    onSubmit(values, recipients)
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          reset(DEFAULT_VALUES)
          setRecipients([])
        }
        onOpenChange(next)
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-130 -translate-x-1/2 -translate-y-1/2',
            'max-h-[90dvh] overflow-y-auto rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            New Notification
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-6 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='notification-title'
                className='text-sm font-semibold text-foreground'
              >
                Title
              </label>
              <input
                id='notification-title'
                type='text'
                aria-invalid={!!errors.title}
                placeholder='e.g. Scheduled maintenance tonight'
                className='h-12 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('title')}
              />
              {errors.title && (
                <p className='text-xs text-destructive'>
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='notification-body'
                className='text-sm font-semibold text-foreground'
              >
                Message
              </label>
              <textarea
                id='notification-body'
                rows={4}
                aria-invalid={!!errors.body}
                placeholder='Write the update customers will see…'
                className='w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('body')}
              />
              {errors.body && (
                <p className='text-xs text-destructive'>
                  {errors.body.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-foreground'>
                Audience
              </label>
              <Controller
                control={control}
                name='audience'
                render={({ field }) => (
                  <SegmentToggle
                    ariaLabel='Choose audience'
                    value={field.value}
                    onChange={(value) => {
                      field.onChange(value)
                      if (value === 'all') {
                        setRecipients([])
                        setValue('recipientIds', [])
                      }
                    }}
                    options={AUDIENCE_OPTIONS}
                  />
                )}
              />
            </div>

            {audience === 'selected' && (
              <div className='flex flex-col gap-2'>
                <CustomerPicker
                  selected={recipients}
                  onChange={(next) => {
                    setRecipients(next)
                    setValue(
                      'recipientIds',
                      next.map((n) => n.id),
                      { shouldValidate: true },
                    )
                  }}
                  ariaInvalid={!!errors.recipientIds}
                />
                <p className='text-xs text-muted-foreground'>
                  {recipients.length} customer
                  {recipients.length === 1 ? '' : 's'} selected
                </p>
                {errors.recipientIds && (
                  <p className='text-xs text-destructive'>
                    {errors.recipientIds.message}
                  </p>
                )}
              </div>
            )}

            <div className='grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                {isSubmitting ? 'Sending…' : 'Continue'}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
