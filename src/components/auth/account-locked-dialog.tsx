import { AuthStatusDialog } from './auth-status-dialog'
import LockIcon from '@/assets/svgs/LockIcon'

interface AccountLockedDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AccountLockedDialog({
  open,
  onOpenChange,
}: AccountLockedDialogProps) {
  return (
    <AuthStatusDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={
        <span className='w-10 sm:w-[56px] h-10 sm:h-[56px] text-white'>
          <LockIcon />
        </span>
      }
      title='Account Locked'
      description='Your account has been temporarily locked due to multiple failed login attempts. Please contact an administrator to regain access.'
    />
  )
}
