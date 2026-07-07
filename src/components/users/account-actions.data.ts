import type { RevokeAccess } from '@/types/user'

export type AccountAction =
  | 'suspend'
  | 'soft-block'
  | 'deactivate'
  | 'unlock'
  | 'enable-pnd'
  | 'disable-pnd'
  | 'update-contact'
  | 'revoke-devices'

export const ACCOUNT_ACTION_LABELS: Record<AccountAction, string> = {
  suspend: 'Suspend account',
  'soft-block': 'Soft block account',
  deactivate: 'Deactivate account',
  unlock: 'Unlock account',
  'enable-pnd': 'Enable PND',
  'disable-pnd': 'Disable PND',
  'update-contact': 'Update contact info',
  'revoke-devices': 'Revoke all devices',
}

export const DESTRUCTIVE_ACCOUNT_ACTIONS = new Set<AccountAction>([
  'suspend',
  'deactivate',
  'enable-pnd',
  'revoke-devices',
])

export function availableAccountActions(
  status: RevokeAccess,
  pndBlocked: boolean,
  hasDevices: boolean
): AccountAction[] {
  const actions: AccountAction[] =
    status === 'none' ? ['suspend', 'soft-block', 'deactivate'] : ['unlock']

  actions.push(pndBlocked ? 'disable-pnd' : 'enable-pnd')
  if (hasDevices) actions.push('revoke-devices')
  actions.push('update-contact')
  return actions
}
