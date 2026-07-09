import { useEffect } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { sanitizeNumericInput } from '@/lib/sanitize-numeric-input'
import type { FraudRule } from '@/types/vas'
import { editFraudRuleSchema, type EditFraudRuleValues } from './vas.schemas'

interface EditFraudRuleDialogProps {
  rule: FraudRule | null
  onOpenChange: (open: boolean) => void
  onSubmit: (values: EditFraudRuleValues) => void
}

const inputClass =
  'h-13 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] py-3 pr-16 pl-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'

export function EditFraudRuleDialog({
  rule,
  onOpenChange,
  onSubmit,
}: EditFraudRuleDialogProps) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditFraudRuleValues>({
    resolver: zodResolver(editFraudRuleSchema),
    defaultValues: { params: [] },
  })

  useEffect(() => {
    if (rule) {
      reset({
        params: rule.params.map((p) => ({ ...p, value: String(p.value) })),
      })
    }
  }, [rule, reset])

  return (
    <Dialog.Root open={rule !== null} onOpenChange={onOpenChange}>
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
            Edit {rule?.name}
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-80 text-center text-sm text-muted-foreground'>
            {rule?.trigger}
          </Dialog.Description>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            {rule?.params.map((param, index) => (
              <div key={param.key} className='flex flex-col gap-2'>
                <label
                  htmlFor={`param-${param.key}`}
                  className='text-sm font-semibold text-foreground'
                >
                  {param.label}
                </label>
                <div className='relative'>
                  <Controller
                    control={control}
                    name={`params.${index}.value`}
                    render={({ field }) => (
                      <input
                        id={`param-${param.key}`}
                        type='text'
                        inputMode='decimal'
                        aria-invalid={!!errors.params?.[index]?.value}
                        className={inputClass}
                        value={field.value}
                        onBlur={field.onBlur}
                        onChange={(e) =>
                          field.onChange(sanitizeNumericInput(e.target.value))
                        }
                      />
                    )}
                  />
                  <span className='pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-sm text-muted-foreground'>
                    {param.unit}
                  </span>
                </div>
                {errors.params?.[index]?.value && (
                  <p className='text-xs text-destructive'>
                    {errors.params[index]?.value?.message}
                  </p>
                )}
              </div>
            ))}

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
