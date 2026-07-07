import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { AmountInput } from '@/components/common'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { WalletCurrency } from '@/types/business'
import { CURRENCY_SYMBOLS, PND_REASON_OPTIONS } from './business-labels.data'
import { placePndSchema, type PlacePndValues } from './business.schemas'

interface PlacePndDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currency: WalletCurrency
  onSubmit: (values: PlacePndValues) => void
}

const DEFAULT_VALUES: PlacePndValues = {
  scope: 'partial',
  amount: '',
  reason: 'fraud_suspicion',
  reference: '',
}

export function PlacePndDialog({
  open,
  onOpenChange,
  currency,
  onSubmit,
}: PlacePndDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PlacePndValues>({
    resolver: zodResolver(placePndSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const scope = useWatch({ control, name: 'scope' })
  const reason = useWatch({ control, name: 'reason' })
  const selectedReason = PND_REASON_OPTIONS.find((r) => r.value === reason)

  const submit = (values: PlacePndValues) => {
    onSubmit(values)
    reset(DEFAULT_VALUES)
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
            Place PND — {currency}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <span className='text-sm font-semibold text-foreground'>
                Scope
              </span>
              <Controller
                control={control}
                name='scope'
                render={({ field }) => (
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    className='grid grid-cols-2 gap-3'
                  >
                    <label className='flex items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm font-medium text-foreground'>
                      <RadioGroupItem value='full' />
                      Full account
                    </label>
                    <label className='flex items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm font-medium text-foreground'>
                      <RadioGroupItem value='partial' />
                      Partial (lien)
                    </label>
                  </RadioGroup>
                )}
              />
            </div>

            {scope === 'partial' && (
              <div className='flex flex-col gap-2'>
                <label
                  htmlFor='pnd-amount'
                  className='text-sm font-semibold text-foreground'
                >
                  Lien amount
                </label>
                <Controller
                  control={control}
                  name='amount'
                  render={({ field }) => (
                    <AmountInput
                      id='pnd-amount'
                      prefix={CURRENCY_SYMBOLS[currency]}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      ariaInvalid={!!errors.amount}
                    />
                  )}
                />
                {errors.amount && (
                  <p className='text-xs text-destructive'>
                    {errors.amount.message}
                  </p>
                )}
              </div>
            )}

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='pnd-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason
              </label>
              <Controller
                control={control}
                name='reason'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id='pnd-reason'
                      aria-label='PND reason'
                      className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue>
                        {(value: string | null) =>
                          PND_REASON_OPTIONS.find((o) => o.value === value)
                            ?.label ?? 'Select reason'
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {PND_REASON_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {selectedReason && (
                <p className='text-xs text-muted-foreground'>
                  {selectedReason.behaviour}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='pnd-reference'
                className='text-sm font-semibold text-foreground'
              >
                Reference{' '}
                {reason === 'regulatory_court_order' ? '' : '(optional)'}
              </label>
              <input
                id='pnd-reference'
                aria-invalid={!!errors.reference}
                placeholder='Supporting reference, if applicable'
                className='h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('reference')}
              />
              {errors.reference && (
                <p className='text-xs text-destructive'>
                  {errors.reference.message}
                </p>
              )}
            </div>

            <p className='text-xs text-muted-foreground'>
              This request requires a second approver before it takes effect.
            </p>

            <div className='grid grid-cols-2 gap-4'>
              <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
                Cancel
              </Dialog.Close>
              <button
                type='submit'
                disabled={isSubmitting}
                className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
              >
                Submit for Approval
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
