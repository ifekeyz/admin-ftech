import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { cardsApi } from '@/api/endpoints/cards'
import { queryKeys } from '@/api/query-keys'
import type { CardListParams } from '@/types/card'

export function useCards(params?: CardListParams) {
  return useQuery({
    queryKey: queryKeys.cards.list(params),
    queryFn: () => cardsApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useCard(sudoCardId: string | null) {
  return useQuery({
    queryKey: queryKeys.cards.detail(sudoCardId ?? ''),
    queryFn: () => cardsApi.getOne(sudoCardId as string),
    enabled: Boolean(sudoCardId),
  })
}
