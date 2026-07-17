import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { AmountInput } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DEBIT_ACCOUNT_OPTIONS } from './wallets.data'
import { fundWalletSchema, type FundWalletValues } from './wallets.schemas'

interface FundWalletDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  accountNumber: string
  accountName: string
  onSubmit: (values: FundWalletValues) => void
  isSubmitting?: boolean
}

const DEFAULT_VALUES: FundWalletValues = {
  debitAccountNumber: '',
  amount: '',
  reason: '',
}

export function FundWalletDialog({
  open,
  onOpenChange,
  accountNumber,
  accountName,
  onSubmit,
  isSubmitting = false,
}: FundWalletDialogProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FundWalletValues>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const submit = (values: FundWalletValues) => {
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
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Fund Wallet
          </Dialog.Title>

          <div className='mt-4 rounded-[10px] bg-[#F6F6F6] px-4 py-3 text-sm'>
            <p className='font-semibold text-foreground'>{accountName}</p>
            <p className='text-muted-foreground'>
              Crediting account: {accountNumber}
            </p>
          </div>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-5 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='fund-debit-account'
                className='text-sm font-semibold text-foreground'
              >
                Debit Account
              </label>
              <Controller
                control={control}
                name='debitAccountNumber'
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger
                      id='fund-debit-account'
                      aria-label='Debit account'
                      aria-invalid={!!errors.debitAccountNumber}
                      className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue>
                        {(value: string | null) =>
                          DEBIT_ACCOUNT_OPTIONS.find((o) => o.value === value)
                            ?.label ?? 'Select debit account'
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {DEBIT_ACCOUNT_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.debitAccountNumber && (
                <p className='text-xs text-destructive'>
                  {errors.debitAccountNumber.message}
                </p>
              )}
            </div>

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='fund-amount'
                className='text-sm font-semibold text-foreground'
              >
                Amount
              </label>
              <Controller
                control={control}
                name='amount'
                render={({ field }) => (
                  <AmountInput
                    id='fund-amount'
                    prefix='₦'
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

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='fund-reason'
                className='text-sm font-semibold text-foreground'
              >
                Reason
              </label>
              <textarea
                id='fund-reason'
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
                {isSubmitting ? 'Funding…' : 'Fund Wallet'}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
