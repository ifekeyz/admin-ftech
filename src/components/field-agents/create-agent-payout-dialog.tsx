import { Dialog } from '@base-ui/react/dialog'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { AmountInput, InlineError } from '@/components/common'
import {
  createAgentPayoutSchema,
  type CreateAgentPayoutValues,
} from './agent-payout.schemas'

interface CreateAgentPayoutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  agentName: string
  onSubmit: (values: CreateAgentPayoutValues) => void
  isSubmitting?: boolean
  error?: unknown
}

const inputClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

const DEFAULT_VALUES: CreateAgentPayoutValues = {
  amount: '',
  reason: '',
  note: '',
}

export function CreateAgentPayoutDialog({
  open,
  onOpenChange,
  agentName,
  onSubmit,
  isSubmitting = false,
  error,
}: CreateAgentPayoutDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateAgentPayoutValues>({
    resolver: zodResolver(createAgentPayoutSchema),
    defaultValues: DEFAULT_VALUES,
  })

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
            'max-h-[90dvh] overflow-y-auto rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Create payout
          </Dialog.Title>
          <Dialog.Description className='mt-1 text-center text-sm text-muted-foreground'>
            Send a payout to {agentName}
          </Dialog.Description>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <InlineError error={error} />

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='payout-amount'
                className='text-sm font-semibold text-foreground'
              >
                Amount:
              </label>
              <Controller
                control={control}
                name='amount'
                render={({ field }) => (
                  <AmountInput
                    id='payout-amount'
                    value={field.value}
                    onChange={field.onChange}
                    prefix='₦'
                    placeholder='0.00'
                    ariaInvalid={!!errors.amount}
                  />
                )}
              />
              {errors.amount && (
                <p className='text-xs text-destructive'>{errors.amount.message}</p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='payout-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason:
              </label>
              <input
                id='payout-reason'
                placeholder='e.g. Commission, Bonus'
                aria-invalid={!!errors.reason}
                className={inputClass}
                {...register('reason')}
              />
              {errors.reason && (
                <p className='text-xs text-destructive'>{errors.reason.message}</p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='payout-note'
                className='text-sm font-semibold text-foreground'
              >
                Note{' '}
                <span className='font-normal text-muted-foreground'>(optional)</span>
              </label>
              <input
                id='payout-note'
                placeholder='Add context for this payout'
                className={inputClass}
                {...register('note')}
              />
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
                Review payout
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
