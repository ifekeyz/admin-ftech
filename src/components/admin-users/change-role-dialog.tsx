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
import { ADMIN_ROLE_OPTIONS } from './admin-users.data'

interface ChangeRoleDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (role: string) => void
}

export function ChangeRoleDialog({
  open,
  onOpenChange,
  onConfirm,
}: ChangeRoleDialogProps) {
  const [role, setRole] = useState('')
  const [error, setError] = useState(false)

  const handleUpdate = () => {
    if (!role) {
      setError(true)
      return
    }
    onConfirm(role)
    setRole('')
    setError(false)
  }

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
            Change Role
          </Dialog.Title>

          <div className='mt-7 flex flex-col gap-2'>
            <label className='text-sm font-semibold text-foreground'>Role:</label>
            <Select
              value={role}
              onValueChange={(v) => {
                setRole(v ?? '')
                setError(false)
              }}
            >
              <SelectTrigger
                aria-label='Select role'
                aria-invalid={error}
                className='h-12! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
              >
                <SelectValue placeholder='Select Role' />
              </SelectTrigger>
              <SelectContent>
                {ADMIN_ROLE_OPTIONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {error && <p className='text-xs text-destructive'>Select a role</p>}
          </div>

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Cancel
            </Dialog.Close>
            <button
              type='button'
              onClick={handleUpdate}
              className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Update Role
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
