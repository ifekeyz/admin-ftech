import { DetailSection, InfoCard } from '@/components/common'
import type { BusinessDetail } from './business.mappers'

interface BusinessOverviewTabProps {
  business: BusinessDetail
}

export function BusinessOverviewTab({ business }: BusinessOverviewTabProps) {
  return (
    <div className='flex flex-col gap-6'>
      <DetailSection title='Business Information'>
        <InfoCard
          rows={[
            { label: 'Business name:', value: business.business.businessName },
            {
              label: 'RC / registration no.:',
              value: business.business.rcNumber,
            },
            { label: 'Business email:', value: business.business.email },
            { label: 'Business contact:', value: business.business.contact },
            {
              label: 'Registered address:',
              value: business.business.address,
            },
            { label: 'Onboarded:', value: business.business.createdAt },
          ]}
        />
      </DetailSection>

      <DetailSection title='Owner'>
        <InfoCard
          rows={[
            { label: 'Name:', value: business.owner.name },
            { label: 'Email:', value: business.email },
            { label: 'Phone:', value: business.owner.phone },
          ]}
        />
      </DetailSection>
    </div>
  )
}
