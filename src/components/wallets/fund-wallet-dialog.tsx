import { useMemo } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn, formatCurrency } from '@/lib/utils'
import { AmountInput } from '@/components/common'
import { usePlatformAccounts } from '@/hooks'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { platformAccountLabel } from './wallets.mappers'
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
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<FundWalletValues>({
    resolver: zodResolver(fundWalletSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const platformAccountsQuery = usePlatformAccounts({ enabled: open })
  const platformAccounts = useMemo(
    () =>
      (platformAccountsQuery.data?.items ?? [])
        .filter((a) => a.canDebit && a.status === 'Active')
        .sort((a, b) => Number(b.isDefault) - Number(a.isDefault)),
    [platformAccountsQuery.data],
  )
  const debitOptions = useMemo(
    () =>
      platformAccounts.map((a) => ({
        value: a.accountNumber,
        label: platformAccountLabel(a),
      })),
    [platformAccounts],
  )

  const selectedDebitAccount = useWatch({ control, name: 'debitAccountNumber' })
  const selectedPlatformAccount = platformAccounts.find(
    (a) => a.accountNumber === selectedDebitAccount,
  )

  const submit = (values: FundWalletValues) => {
    if (selectedPlatformAccount) {
      const amountValue = Number(values.amount.replace(/[,\s]/g, ''))
      if (amountValue > selectedPlatformAccount.balance) {
        setError('amount', {
          type: 'manual',
          message: `Amount exceeds available balance (${formatCurrency(
            selectedPlatformAccount.balance,
            selectedPlatformAccount.currency,
          )})`,
        })
        return
      }
    }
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
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-120 -translate-x-1/2 -translate-y-1/2',
            'max-h-[90dvh] overflow-y-auto rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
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
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value)
                      clearErrors('amount')
                    }}
                  >
                    <SelectTrigger
                      id='fund-debit-account'
                      aria-label='Debit account'
                      aria-invalid={!!errors.debitAccountNumber}
                      disabled={platformAccountsQuery.isLoading}
                      className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
                    >
                      <SelectValue>
                        {(value: string | null) =>
                          debitOptions.find((o) => o.value === value)?.label ??
                          (platformAccountsQuery.isLoading
                            ? 'Loading accounts…'
                            : 'Select debit account')
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {debitOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {platformAccountsQuery.isError && (
                <p className='text-xs text-destructive'>
                  Couldn't load platform accounts. Close and reopen to retry.
                </p>
              )}
              {selectedPlatformAccount && (
                <div className='flex flex-col gap-0.5 text-xs text-muted-foreground'>
                  <p>{selectedPlatformAccount.accountName.trim()}</p>
                  <p>Account number: {selectedPlatformAccount.accountNumber}</p>
                  <p>
                    Available balance:{' '}
                    {formatCurrency(
                      selectedPlatformAccount.balance,
                      selectedPlatformAccount.currency,
                    )}
                  </p>
                </div>
              )}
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
                    onChange={(value) => {
                      field.onChange(value)
                      if (errors.amount?.type === 'manual') {
                        clearErrors('amount')
                      }
                    }}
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
