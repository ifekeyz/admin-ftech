import type { RevokeAccess } from '@/types/user'

export type AccountAction =
  | 'suspend'
  | 'soft-block'
  | 'deactivate'
  | 'unlock'
  | 'update-contact'
  | 'revoke-devices'

const LABELS: Record<AccountAction, string> = {
  suspend: 'Suspend Account',
  'soft-block': 'Soft Block Account',
  deactivate: 'Deactivate Account',
  unlock: 'Unlock Account',
  'update-contact': 'Update Contact Info',
  'revoke-devices': 'Revoke Device Access',
}

interface AccountActionsProps {
  status: RevokeAccess
  hasDevices: boolean
  onAction: (action: AccountAction) => void
}

function availableActions(
  status: RevokeAccess,
  hasDevices: boolean
): AccountAction[] {
  const actions: AccountAction[] =
    status === 'none' ? ['suspend', 'soft-block', 'deactivate'] : ['unlock']

  actions.push('update-contact')
  if (hasDevices) actions.push('revoke-devices')
  return actions
}

export function AccountActions({
  status,
  hasDevices,
  onAction,
}: AccountActionsProps) {
  const actions = availableActions(status, hasDevices)
  return (
    <div className='grid grid-cols-2 gap-3 rounded-[12px] border border-[#D2D2D2] p-4'>
      {actions.map((action) => (
        <button
          key={action}
          type='button'
          onClick={() => onAction(action)}
          className='rounded-[8px] border border-[#031E3C] bg-card px-3 py-3 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40'
        >
          {LABELS[action]}
        </button>
      ))}
    </div>
  )
}
