import { useState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { SegmentToggle } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CustomerPicker } from './customer-picker'
import {
  sendNotificationSchema,
  type SendNotificationValues,
} from './customer-notifications.schemas'
import type {
  NotificationAudience,
  NotificationRecipient,
  NotificationType,
} from '@/types/customer-notification'

const AUDIENCE_OPTIONS: { value: NotificationAudience; label: string }[] = [
  { value: 'all', label: 'All Customers' },
  { value: 'selected', label: 'Select Customers' },
]

const TYPE_OPTIONS: { value: NotificationType; label: string }[] = [
  { value: 'transaction_alert', label: 'Transaction Alert' },
  { value: 'kyc_update', label: 'KYC Update' },
  { value: 'marketing', label: 'Marketing' },
]

const TYPE_LABEL: Record<NotificationType, string> = {
  transaction_alert: 'Transaction Alert',
  kyc_update: 'KYC Update',
  marketing: 'Marketing',
}

const DEFAULT_VALUES: SendNotificationValues = {
  title: '',
  body: '',
  type: 'marketing',
  audience: 'all',
  recipientIds: [],
}

interface SendNotificationFormProps {
  onSubmit: (
    values: SendNotificationValues,
    recipients: NotificationRecipient[],
  ) => void
  isSubmitting?: boolean
}

export function SendNotificationForm({
  onSubmit,
  isSubmitting = false,
}: SendNotificationFormProps) {
  const [recipients, setRecipients] = useState<NotificationRecipient[]>([])

  const {
    register,
    control,
    handleSubmit,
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
    <div className='flex flex-1 flex-col items-center gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
      <h2 className='text-lg font-bold text-foreground'>New Notification</h2>

      <form
        onSubmit={handleSubmit(submit)}
        className='flex w-full max-w-130 flex-col gap-5'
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
            <p className='text-xs text-destructive'>{errors.title.message}</p>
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
            <p className='text-xs text-destructive'>{errors.body.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-sm font-semibold text-foreground'>
            Type
          </label>
          <Controller
            control={control}
            name='type'
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(v) => field.onChange(v ?? 'marketing')}
              >
                <SelectTrigger
                  aria-label='Notification type'
                  aria-invalid={!!errors.type}
                  className='h-12! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                >
                  <SelectValue placeholder='Select type'>
                    {(v: string | null) =>
                      v ? TYPE_LABEL[v as NotificationType] : 'Select type'
                    }
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.type && (
            <p className='text-xs text-destructive'>{errors.type.message}</p>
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
                className='self-start sm:self-start'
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

        <button
          type='submit'
          disabled={isSubmitting}
          className='self-start rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
        >
          {isSubmitting ? 'Sending…' : 'Continue'}
        </button>
      </form>
    </div>
  )
}
