import { DetailSection, InfoCard } from '@/components/common'
import type { UserDetail } from './users.data'

interface UserOverviewTabProps {
  user: UserDetail
}

export function UserOverviewTab({ user }: UserOverviewTabProps) {
  return (
    <div className='flex flex-col gap-6'>
      <DetailSection title='Personal Information'>
        <InfoCard
          rows={[
            { label: 'Email:', value: user.personal.email },
            { label: 'Phone:', value: user.personal.phone },
            { label: 'Address type:', value: user.personal.addressType },
            { label: 'Field agent:', value: user.personal.fieldAgent },
            { label: 'Created at:', value: user.personal.createdAt },
          ]}
        />
      </DetailSection>

      <DetailSection title='Referral'>
        <InfoCard
          rows={[
            { label: 'Code:', value: user.referral.code },
            {
              label: 'Referred users:',
              value: user.referral.referredCount,
            },
            { label: 'Referral balance:', value: user.referral.balance },
          ]}
        />
      </DetailSection>
    </div>
  )
}
