import { AuthStatusDialog } from './auth-status-dialog'
import { AuthSubmitButton } from './auth-submit-button'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface SessionExpiringDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onStayLoggedIn: () => void

  secondsLeft?: number
}

export function SessionExpiringDialog({
  open,
  onOpenChange,
  onStayLoggedIn,
  secondsLeft,
}: SessionExpiringDialogProps) {
  const description =
    secondsLeft && secondsLeft > 0
      ? `You will be logged out in ${secondsLeft}s due to inactivity.`
      : 'Your session will expire soon due to inactivity.'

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
      description={description}
    >
      <AuthSubmitButton type='button' onClick={onStayLoggedIn}>
        Stay Logged In
      </AuthSubmitButton>
    </AuthStatusDialog>
  )
}
