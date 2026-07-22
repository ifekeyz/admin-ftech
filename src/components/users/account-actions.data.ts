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

export const REVOKE_ACCESS_MAP: Record<
  'suspend' | 'soft-block' | 'deactivate' | 'unlock',
  RevokeAccess
> = {
  suspend: 'suspend',
  'soft-block': 'soft-block',
  deactivate: 'full-block',
  unlock: 'none',
}

export interface ActionConfirmCopy {
  title: string
  description: string
  confirmLabel: string
  destructive?: boolean
}

export interface ActionSuccessCopy {
  title: string
  description: string
}

export const USER_ACTION_CONFIRM: Record<
  Exclude<AccountAction, 'update-contact'>,
  ActionConfirmCopy
> = {
  suspend: {
    title: 'Suspend Account',
    description:
      'Are you sure you want to suspend this account? The user will lose access until it is reactivated.',
    confirmLabel: 'Suspend',
    destructive: true,
  },
  'soft-block': {
    title: 'Soft Block Account',
    description:
      'Are you sure you want to soft block this account? Outgoing activity will be restricted.',
    confirmLabel: 'Soft Block',
  },
  deactivate: {
    title: 'Deactivate Account',
    description:
      'Are you sure you want to deactivate this account? This applies a full block on the account.',
    confirmLabel: 'Deactivate',
    destructive: true,
  },
  unlock: {
    title: 'Unlock Account',
    description:
      'Are you sure you want to unlock this account? This clears any access restriction.',
    confirmLabel: 'Unlock',
  },
  'enable-pnd': {
    title: 'Enable PND',
    description:
      'Are you sure you want to block this account from transactions? This applies a Post-No-Debit restriction.',
    confirmLabel: 'Block',
    destructive: true,
  },
  'disable-pnd': {
    title: 'Disable PND',
    description:
      'Are you sure you want to remove the transaction block on this account?',
    confirmLabel: 'Unblock',
  },
  'revoke-devices': {
    title: 'Revoke Device Access',
    description:
      'Are you sure you want to revoke access for all linked devices? They will need to log in again.',
    confirmLabel: 'Revoke',
    destructive: true,
  },
}

export const USER_ACTION_SUCCESS: Record<
  Exclude<AccountAction, 'update-contact'>,
  ActionSuccessCopy
> = {
  suspend: {
    title: 'Account Suspended',
    description: 'This account has been suspended successfully.',
  },
  'soft-block': {
    title: 'Account Soft Blocked',
    description: 'This account has been soft blocked successfully.',
  },
  deactivate: {
    title: 'Account Deactivated',
    description: 'This account has been deactivated successfully.',
  },
  unlock: {
    title: 'Account Unlocked',
    description: 'This account has been unlocked successfully.',
  },
  'enable-pnd': {
    title: 'PND Enabled',
    description: 'This account has been blocked from transactions.',
  },
  'disable-pnd': {
    title: 'PND Disabled',
    description: 'The transaction block on this account has been removed.',
  },
  'revoke-devices': {
    title: 'Device Access Revoked',
    description: 'Access for all linked devices has been revoked.',
  },
}
