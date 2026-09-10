import { useRef } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'

interface EditorUrlDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  label: string
  placeholder?: string
  initialValue?: string
  confirmLabel?: string
  /** Shown as a secondary action; omit to hide (e.g. nothing to remove yet). */
  onRemove?: () => void
  removeLabel?: string
  onSubmit: (value: string) => void
}

export function EditorUrlDialog({
  open,
  onOpenChange,
  title,
  label,
  placeholder = 'https://',
  initialValue = '',
  confirmLabel = 'Apply',
  onRemove,
  removeLabel = 'Remove',
  onSubmit,
}: EditorUrlDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const submit = () => {
    onSubmit(inputRef.current?.value.trim() ?? '')
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-70 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-70 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-8',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-lg font-bold text-foreground'>
            {title}
          </Dialog.Title>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              submit()
            }}
            className='mt-4 flex flex-col gap-4'
          >
            <label className='flex flex-col gap-2 text-sm font-semibold text-foreground'>
              {label}
              <input
                // Remount on open so the field re-seeds from initialValue.
                key={`${open}-${initialValue}`}
                ref={inputRef}
                type='url'
                autoFocus
                defaultValue={initialValue}
                placeholder={placeholder}
                className='h-11 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm font-normal text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
              />
            </label>

            <div className='mt-1 flex items-center justify-between gap-3'>
              {onRemove ? (
                <button
                  type='button'
                  onClick={() => {
                    onRemove()
                    onOpenChange(false)
                  }}
                  className='text-sm font-semibold text-destructive outline-none transition-colors hover:text-destructive/80'
                >
                  {removeLabel}
                </button>
              ) : (
                <span />
              )}

              <div className='flex gap-3'>
                <Dialog.Close className='rounded-full border border-[#D2D2D2] bg-card px-5 py-2.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40'>
                  Cancel
                </Dialog.Close>
                <button
                  type='submit'
                  className='rounded-full bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  {confirmLabel}
                </button>
              </div>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
