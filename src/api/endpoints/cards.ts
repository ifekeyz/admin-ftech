import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type { CardListItem, CardListParams } from '@/types/card'

export const cardsApi = {
  getAll: (params?: CardListParams) =>
    client.get<never, Paginated<CardListItem>>('/cards', { params }),

  getOne: (sudoCardId: string) =>
    client.get<never, CardListItem>(`/cards/${sudoCardId}`),
}
