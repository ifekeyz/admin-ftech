import { cn } from '@/lib/utils'
import type { RevokeAccess } from '@/types/user'
import {
  ACCOUNT_ACTION_LABELS,
  DESTRUCTIVE_ACCOUNT_ACTIONS,
  availableAccountActions,
  type AccountAction,
} from './account-actions.data'

interface AccountActionsGridProps {
  status: RevokeAccess
  pndBlocked: boolean
  hasDevices: boolean
  onAction: (action: AccountAction) => void
  actions?: AccountAction[]
}

export function AccountActionsGrid({
  status,
  pndBlocked,
  hasDevices,
  onAction,
  actions: actionsOverride,
}: AccountActionsGridProps) {
  const actions =
    actionsOverride ?? availableAccountActions(status, pndBlocked, hasDevices)
  return (
    <div className='grid grid-cols-2 gap-2.5'>
      {actions.map((action) => {
        const destructive = DESTRUCTIVE_ACCOUNT_ACTIONS.has(action)
        return (
          <button
            key={action}
            type='button'
            onClick={() => onAction(action)}
            className={cn(
              'w-full rounded-[10px] px-3 py-3 text-center text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-500/40',
              action === 'update-contact' && 'col-span-2',
              destructive
                ? 'bg-destructive/10 text-destructive hover:bg-destructive/15'
                : 'border border-[#D2D2D2] bg-card text-foreground hover:bg-muted'
            )}
          >
            {ACCOUNT_ACTION_LABELS[action]}
          </button>
        )
      })}
    </div>
  )
}
