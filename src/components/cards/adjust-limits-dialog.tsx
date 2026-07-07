import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { toEditableAmount } from '@/lib/format-amount-input'
import { AmountInput } from '@/components/common'
import type { CardLimits } from '@/types/card'
import {
  adjustLimitsSchema,
  ADJUST_LIMITS_FIELDS,
  type AdjustLimitsValues,
} from './card.schemas'

interface AdjustLimitsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  limits: CardLimits | undefined
  currencySymbol: string
  onSubmit: (values: AdjustLimitsValues) => void
}

export function AdjustLimitsDialog({
  open,
  onOpenChange,
  limits,
  currencySymbol,
  onSubmit,
}: AdjustLimitsDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdjustLimitsValues>({
    resolver: zodResolver(adjustLimitsSchema),
    values: {
      perTransaction: toEditableAmount(limits?.perTransaction),
      daily: toEditableAmount(limits?.daily),
      monthly: toEditableAmount(limits?.monthly),
      reason: '',
    },
  })

  const submit = (values: AdjustLimitsValues) => {
    onSubmit(values)
    reset()
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[480px] -translate-x-1/2 -translate-y-1/2',
            'max-h-[90dvh] overflow-y-auto rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Adjust Limits
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            {ADJUST_LIMITS_FIELDS.map(({ key, label }) => (
              <div key={key} className='flex flex-col gap-2'>
                <label
                  htmlFor={`limit-${key}`}
                  className='text-sm font-semibold text-foreground'
                >
                  {label}
                </label>
                <Controller
                  control={control}
                  name={key}
                  render={({ field }) => (
                    <AmountInput
                      id={`limit-${key}`}
                      prefix={currencySymbol}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      ariaInvalid={!!errors[key]}
                    />
                  )}
                />
                {errors[key] && (
                  <p className='text-xs text-destructive'>
                    {errors[key]?.message}
                  </p>
                )}
              </div>
            ))}

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='limit-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason
              </label>
              <textarea
                id='limit-reason'
                rows={3}
                aria-invalid={!!errors.reason}
                className='w-full resize-none rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('reason')}
              />
              {errors.reason && (
                <p className='text-xs text-destructive'>
                  {errors.reason.message}
                </p>
              )}
              <p className='text-xs text-muted-foreground'>
                This action requires a second approver.
              </p>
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
                Submit
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
