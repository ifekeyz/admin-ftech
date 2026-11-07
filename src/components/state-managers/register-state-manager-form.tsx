import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InlineError } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { NIGERIAN_STATES } from './state-managers.data'
import {
  registerStateManagerSchema,
  type RegisterStateManagerValues,
} from './state-manager.schemas'

interface RegisterStateManagerFormProps {
  onSubmit: (values: RegisterStateManagerValues) => void
  isSubmitting?: boolean
  error?: unknown
}

const inputClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
const triggerClass =
  'h-12! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
const labelClass = 'text-sm font-semibold text-foreground'

const DEFAULT_VALUES: RegisterStateManagerValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  state: '',
  lga: '',
}

export function RegisterStateManagerForm({
  onSubmit,
  isSubmitting = false,
  error,
}: RegisterStateManagerFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterStateManagerValues>({
    resolver: zodResolver(registerStateManagerSchema),
    defaultValues: DEFAULT_VALUES,
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className='flex flex-col gap-5'
    >
      <InlineError error={error} />

      <div className='grid gap-5 md:grid-cols-2'>
        <div className='flex flex-col gap-2'>
          <label htmlFor='sm-name' className={labelClass}>
            Full Name:
          </label>
          <input
            id='sm-name'
            placeholder='e.g John Doe'
            autoComplete='off'
            aria-invalid={!!errors.fullName}
            className={inputClass}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className='text-xs text-destructive'>{errors.fullName.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label htmlFor='sm-email' className={labelClass}>
            Email Address:
          </label>
          <input
            id='sm-email'
            type='email'
            placeholder='e.g johndoe@gmail.com'
            autoComplete='off'
            aria-invalid={!!errors.email}
            className={inputClass}
            {...register('email')}
          />
          {errors.email && (
            <p className='text-xs text-destructive'>{errors.email.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label htmlFor='sm-phone' className={labelClass}>
            Phone Number:
          </label>
          <input
            id='sm-phone'
            type='tel'
            inputMode='numeric'
            maxLength={11}
            placeholder='e.g 08012345678'
            autoComplete='off'
            aria-invalid={!!errors.phoneNumber}
            className={inputClass}
            {...register('phoneNumber')}
          />
          {errors.phoneNumber && (
            <p className='text-xs text-destructive'>
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label className={labelClass}>State:</label>
          <Controller
            control={control}
            name='state'
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  aria-invalid={!!errors.state}
                  className={triggerClass}
                >
                  <SelectValue placeholder='Select State' />
                </SelectTrigger>
                <SelectContent>
                  {NIGERIAN_STATES.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.state && (
            <p className='text-xs text-destructive'>{errors.state.message}</p>
          )}
        </div>

        <div className='flex flex-col gap-2'>
          <label htmlFor='sm-lga' className={labelClass}>
            LGA:
          </label>
          <input
            id='sm-lga'
            placeholder='e.g Ikeja'
            autoComplete='off'
            aria-invalid={!!errors.lga}
            className={inputClass}
            {...register('lga')}
          />
          {errors.lga && (
            <p className='text-xs text-destructive'>{errors.lga.message}</p>
          )}
        </div>
      </div>

      <button
        type='submit'
        disabled={isSubmitting}
        className='self-start rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
      >
        {isSubmitting ? 'Sending code…' : 'Send verification code'}
      </button>
    </form>
  )
}
