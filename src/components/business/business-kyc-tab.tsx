import { EmptyState, InfoCard } from '@/components/common'
import type { KycChecklistItem } from '@/types/business'

interface BusinessKycTabProps {
  checklist: KycChecklistItem[]
}

export function BusinessKycTab({ checklist }: BusinessKycTabProps) {
  if (checklist.length === 0) {
    return (
      <EmptyState
        title='No KYC record yet.'
        description='This business has not started KYC review.'
      />
    )
  }

  return (
    <InfoCard
      rows={checklist.map((entry) => ({
        label: `${entry.item}:`,
        value: entry.detail,
      }))}
    />
  )
}
