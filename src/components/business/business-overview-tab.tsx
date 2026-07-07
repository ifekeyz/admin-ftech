import { InfoCard } from '@/components/common'
import type { BusinessDetails } from '@/types/business'

interface BusinessOverviewTabProps {
  details: BusinessDetails
}

export function BusinessOverviewTab({ details }: BusinessOverviewTabProps) {
  return (
    <InfoCard
      rows={[
        { label: 'Legal name:', value: details.legalName },
        { label: 'Trading name:', value: details.tradingName },
        { label: 'RC / registration no.:', value: details.rcNumber },
        { label: 'Business type:', value: details.businessType },
        { label: 'Industry:', value: details.industry },
        { label: 'TIN:', value: details.tin },
        { label: 'Incorporation date:', value: details.incorporationDate },
        { label: 'Registered address:', value: details.registeredAddress },
        {
          label: 'Primary account number:',
          value: details.primaryAccountNumber,
        },
        { label: 'Onboarded:', value: details.onboardedAt },
      ]}
    />
  )
}
