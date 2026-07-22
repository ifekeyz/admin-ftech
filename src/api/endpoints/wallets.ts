import client from '@/api/client'
import type {
  FundWalletPayload,
  FundWalletResult,
  PlatformAccountsResult,
  WalletSearchResult,
} from '@/types/wallet'

interface WalletSearchEnvelope {
  success: boolean
  message: string
  data: WalletSearchResult[]
}

interface FundWalletEnvelope {
  success: boolean
  message: string
  data: FundWalletResult
}

export const walletsApi = {
  searchByEmail: async (email: string): Promise<WalletSearchResult | null> => {
    const envelope = await client.get<never, WalletSearchEnvelope>(
      '/virtual-accounts/search',
      { params: { q: email } }
    )
    return envelope.data[0] ?? null
  },

  fund: async (payload: FundWalletPayload): Promise<FundWalletResult> => {
    const envelope = await client.post<never, FundWalletEnvelope>(
      '/virtual-accounts/fund',
      payload
    )
    return envelope.data
  },

  getPlatformAccounts: () =>
    client.get<never, PlatformAccountsResult>(
      '/business-users/platform-accounts'
    ),
}
