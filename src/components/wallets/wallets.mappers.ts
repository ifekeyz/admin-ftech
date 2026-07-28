import { formatCurrency, toQueryParams } from '@/lib/utils'
import { TRANSFER_LINK_BASE_URL } from '@/lib/constants'
import type { PlatformAccount, WalletAccountEntry } from '@/types/wallet'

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
  isBusinessAccount: boolean,
): WalletAccountEntry[] | undefined {
  return accounts?.filter((a) => a.isBusinessAccount === isBusinessAccount)
}

export function platformAccountPurpose(account: PlatformAccount): string {
  const parts = account.accountName.split('/')
  return parts.length > 1 ? parts[parts.length - 1].trim() : 'Main Account'
}

export function platformAccountLabel(account: PlatformAccount): string {
  const last4 = account.accountNumber.slice(-4)
  const balance = formatCurrency(account.balance, account.currency)
  return `${platformAccountPurpose(account)} (••••${last4}) — ${balance}`
}

export function accountHolderName(account: WalletAccountEntry): string {
  const parts = account.accountName.split('/')
  return parts.length > 1 ? parts[parts.length - 1].trim() : account.accountName
}

export function transferLink(account: WalletAccountEntry): string {
  return `${TRANSFER_LINK_BASE_URL}${toQueryParams({
    accountNumber: account.accountNumber,
    accountName: account.accountName,
    bankName: account.bankName,
  })}`
}
