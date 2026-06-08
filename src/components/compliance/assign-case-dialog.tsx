import { Dialog } from '@base-ui/react/dialog'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { OFFICERS } from './compliance.data'

interface AssignCaseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAssign: (officer: string) => void
}

export function AssignCaseDialog({
  open,
  onOpenChange,
  onAssign,
}: AssignCaseDialogProps) {
  const [officer, setOfficer] = useState('')
  const [error, setError] = useState(false)

  const handleAssign = () => {
    if (!officer) {
      setError(true)
      return
    }
    onAssign(officer)
    setOfficer('')
    setError(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Assign Case
          </Dialog.Title>

          <div className='mt-7 flex flex-col gap-2'>
            <label className='text-sm font-semibold text-foreground'>
              Officer:
            </label>
            <Select
              value={officer}
              onValueChange={(v) => {
                setOfficer(v ?? '')
                setError(false)
              }}
            >
              <SelectTrigger
                aria-label='Select officer'
                aria-invalid={error}
                className='h-12! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
              >
                <SelectValue placeholder='Select Officer' />
              </SelectTrigger>
              <SelectContent>
                {OFFICERS.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && (
              <p className='text-xs text-destructive'>Select an officer</p>
            )}
          </div>

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Cancel
            </Dialog.Close>
            <button
              type='button'
              onClick={handleAssign}
              className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Assign
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
