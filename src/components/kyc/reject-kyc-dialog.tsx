import { Dialog } from '@base-ui/react/dialog'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { REJECT_REASONS } from './kyc.data'
import { rejectKycSchema, type RejectKycValues } from './kyc.schemas'

interface RejectKycDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isPending?: boolean
  error?: string | null
  onSubmit: (values: RejectKycValues) => void
}

export function RejectKycDialog({
  open,
  onOpenChange,
  isPending = false,
  error,
  onSubmit,
}: RejectKycDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RejectKycValues>({
    resolver: zodResolver(rejectKycSchema),
    defaultValues: { reasonCode: '', note: '' },
  })

  const submit = (values: RejectKycValues) => {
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
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Reject KYC
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='reject-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason Code:
              </label>
              <Controller
                control={control}
                name='reasonCode'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id='reject-reason'
                      aria-invalid={!!errors.reasonCode}
                      className='h-12! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue placeholder='Select Reason' />
                    </SelectTrigger>
                    <SelectContent>
                      {REJECT_REASONS.map((reason) => (
                        <SelectItem key={reason} value={reason}>
                          {reason}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.reasonCode && (
                <p className='text-xs text-destructive'>
                  {errors.reasonCode.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='reject-note'
                className='text-sm font-semibold text-foreground'
              >
                Additional Note:
              </label>
              <textarea
                id='reject-note'
                rows={4}
                className='w-full resize-none rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('note')}
              />
            </div>

            {error && (
              <p className='text-center text-sm text-destructive'>{error}</p>
            )}

            <div className='grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting || isPending}
                className='inline-flex items-center justify-center gap-2 rounded-full bg-destructive py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-destructive/40 disabled:opacity-60'
              >
                {isPending && <Spinner className='size-4' />}
                Reject
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
