import { useEffect } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { FEE_TYPES, type FeeRow } from './settings.data'
import { editFeeSchema, type EditFeeValues } from './settings.schemas'

interface EditFeeDialogProps {
  fee: FeeRow | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: EditFeeValues) => void
}

const inputClass =
  'h-13 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

export function EditFeeDialog({
  fee,
  onOpenChange,
  onSubmit,
}: EditFeeDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditFeeValues>({
    resolver: zodResolver(editFeeSchema),
    defaultValues: { feeType: '', value: '' },
  })

  // Prefill with the selected fee whenever the dialog opens for a new row.
  useEffect(() => {
    if (fee) reset({ feeType: fee.feeType, value: fee.value })
  }, [fee, reset])

  return (
    <Dialog.Root open={fee !== null} onOpenChange={onOpenChange}>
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
            Edit {fee?.transactionType}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label className='text-sm font-semibold text-foreground'>
                Fee Type
              </label>
              <Controller
                control={control}
                name='feeType'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      aria-label='Fee type'
                      aria-invalid={!!errors.feeType}
                      className='h-13! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue placeholder='Select fee type' />
                    </SelectTrigger>
                    <SelectContent>
                      {FEE_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.feeType && (
                <p className='text-xs text-destructive'>{errors.feeType.message}</p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='fee-value' className='text-sm font-semibold text-foreground'>
                Value
              </label>
              <input
                id='fee-value'
                aria-invalid={!!errors.value}
                className={inputClass}
                {...register('value')}
              />
              {errors.value && (
                <p className='text-xs text-destructive'>{errors.value.message}</p>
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
                Save Changes
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
