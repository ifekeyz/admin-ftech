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
import {
  SESSION_TIMEOUTS,
  MAX_LOGIN_ATTEMPTS,
  APPROVAL_THRESHOLDS,
  type SystemConfig,
} from './settings.data'
import {
  editSystemConfigSchema,
  type EditSystemConfigValues,
} from './settings.schemas'

interface EditSystemConfigDialogProps {
  open: boolean
  config: SystemConfig
  onOpenChange: (open: boolean) => void
  onSubmit: (values: EditSystemConfigValues) => void
}

const triggerClass =
  'h-13! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

interface FieldProps {
  label: string
  name: keyof EditSystemConfigValues
  options: readonly string[]
  control: ReturnType<typeof useForm<EditSystemConfigValues>>['control']
}

function SelectField({ label, name, options, control }: FieldProps) {
  return (
    <div className='flex flex-col gap-2'>
      <label className='text-sm font-semibold text-foreground'>{label}</label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Select value={field.value} onValueChange={field.onChange}>
            <SelectTrigger aria-label={label} className={triggerClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  )
}

export function EditSystemConfigDialog({
  open,
  config,
  onOpenChange,
  onSubmit,
}: EditSystemConfigDialogProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<EditSystemConfigValues>({
    resolver: zodResolver(editSystemConfigSchema),
    values: config,
  })

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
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
            Edit System Configuration
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <SelectField
              label='Session Timeout'
              name='sessionTimeout'
              options={SESSION_TIMEOUTS}
              control={control}
            />
            <SelectField
              label='Max Login Attempts'
              name='maxLoginAttempts'
              options={MAX_LOGIN_ATTEMPTS}
              control={control}
            />
            <SelectField
              label='Approval Threshold'
              name='approvalThreshold'
              options={APPROVAL_THRESHOLDS}
              control={control}
            />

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
