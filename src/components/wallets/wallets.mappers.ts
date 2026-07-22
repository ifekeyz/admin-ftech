import type { WalletAccountEntry } from '@/types/wallet'

export function accountStatusLabel(account: WalletAccountEntry): string {
  if (account.isFreezed) return 'Frozen'
  if (account.isBlocked) return 'Blocked'
  if (account.isDeleted) return 'Deleted'
  return account.isActive ? 'Active' : 'Inactive'
}

export function isFundable(account: WalletAccountEntry): boolean {
  return (
    account.isActive &&
    !account.isFreezed &&
    !account.isBlocked &&
    !account.isDeleted
  )
}

export function filterAccountsByBusiness(
  accounts: WalletAccountEntry[] | undefined,
  isBusinessAccount: boolean
): WalletAccountEntry[] | undefined {
  return accounts?.filter((a) => a.isBusinessAccount === isBusinessAccount)
}
