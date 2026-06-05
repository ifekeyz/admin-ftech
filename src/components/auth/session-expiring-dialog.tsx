import { AuthStatusDialog } from './auth-status-dialog'
import { AuthSubmitButton } from './auth-submit-button'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface SessionExpiringDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onStayLoggedIn: () => void
}

export function SessionExpiringDialog({
  open,
  onOpenChange,
  onStayLoggedIn,
}: SessionExpiringDialogProps) {
  return (
    <AuthStatusDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={
        <span className='w-10 sm:w-[56px] h-10 sm:h-[56px] text-white'>
          <WarningIcon />
        </span>
      }
      title='Session Expiring'
      description='Your session will expire soon due to inactivity.'
    >
      <AuthSubmitButton type='button' onClick={onStayLoggedIn}>
        Stay Logged In
      </AuthSubmitButton>
    </AuthStatusDialog>
  )
}
