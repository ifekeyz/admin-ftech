import { Dialog } from '@base-ui/react/dialog'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'

const requiredSchema = z.object({
  note: z.string().min(1, 'This field is required'),
})
const optionalSchema = z.object({ note: z.string() })
type Values = { note: string }

interface NoteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  label: string
  confirmLabel: string
  optional?: boolean
  destructive?: boolean
  isPending?: boolean
  error?: string | null
  onSubmit: (note: string) => void
}

export function NoteDialog({
  open,
  onOpenChange,
  title,
  label,
  confirmLabel,
  optional = false,
  destructive = false,
  isPending = false,
  error,
  onSubmit,
}: NoteDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(optional ? optionalSchema : requiredSchema),
    defaultValues: { note: '' },
  })

  const submit = (values: Values) => {
    onSubmit(values.note)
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
            {title}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(submit)}
            className='mt-7 flex flex-col gap-5'
            noValidate
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='note-input'
                className='text-sm font-semibold text-foreground'
              >
                {label}
              </label>
              <textarea
                id='note-input'
                rows={5}
                aria-invalid={!!errors.note}
                className='w-full resize-none rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
                {...register('note')}
              />
              {errors.note && (
                <p className='text-xs text-destructive'>
                  {errors.note.message}
                </p>
              )}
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
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white outline-none transition-colors focus-visible:ring-2 disabled:opacity-60',
                  destructive
                    ? 'bg-destructive hover:bg-destructive/90 focus-visible:ring-destructive/40'
                    : 'bg-navy-700 hover:bg-navy-600 focus-visible:ring-navy-700/40'
                )}
              >
                {isPending && <Spinner className='size-4' />}
                {confirmLabel}
              </button>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
