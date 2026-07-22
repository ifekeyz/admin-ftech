import { DetailSection, InfoCard } from '@/components/common'
import { KycPhotoReveal } from '@/components/users'
import type { BusinessDetail } from './business.mappers'

interface BusinessKycTabProps {
  business: BusinessDetail
}

export function BusinessKycTab({ business }: BusinessKycTabProps) {
  return (
    <DetailSection title='KYC & Identity'>
      <InfoCard
        rows={[
          {
            label: 'Completed:',
            value: business.kyc.completed ? 'Yes' : 'No',
            valueClassName: business.kyc.completed
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
          { label: 'Tier:', value: business.kyc.tier },
          {
            label: 'Account verified:',
            value: business.kyc.verified ? 'Yes' : 'No',
            valueClassName: business.kyc.verified
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
          { label: 'BVN:', value: business.owner.bvn },
          { label: 'NIN:', value: business.owner.nin },
          { label: 'Document type:', value: business.kyc.documentType },
          {
            label: 'Document verified:',
            value: business.kyc.documentVerified ? 'Yes' : 'No',
            valueClassName: business.kyc.documentVerified
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
        ]}
      />
      <div className='mt-3 rounded-[12px] bg-[#F6F6F6] px-4'>
        <KycPhotoReveal photoUrl={business.kyc.photoUrl} />
      </div>
    </DetailSection>
  )
}
