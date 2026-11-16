import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { walletsApi } from '@/api/endpoints/wallets'
import { queryKeys } from '@/api/query-keys'

export function useWalletByEmail(email: string | null) {
  return useQuery({
    queryKey: queryKeys.wallets.byEmail(email ?? ''),
    queryFn: () => walletsApi.searchByEmail(email as string),
    enabled: Boolean(email),
  })
}

export function usePlatformAccounts(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: queryKeys.wallets.platformAccounts(),
    queryFn: () => walletsApi.getPlatformAccounts(),
    enabled: options?.enabled,
  })
}

export function useFundWallet() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: walletsApi.fund,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.wallets.root() })
    },
  })
}

export function useToggleVirtualAccountBlock() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      accountNumber,
      block,
    }: {
      accountNumber: string
      block: boolean
    }) => walletsApi.toggleAccountBlock(accountNumber, block),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.wallets.root() })
    },
  })
}
