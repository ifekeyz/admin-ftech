import { DetailSection, InfoCard } from '@/components/common'
import { KycPhotoReveal } from './kyc-photo-reveal'
import type { UserDetail } from './users.data'

interface UserKycTabProps {
  user: UserDetail
}

export function UserKycTab({ user }: UserKycTabProps) {
  return (
    <DetailSection title='KYC & Identity'>
      <InfoCard
        rows={[
          {
            label: 'Completed:',
            value: user.kyc.completed ? 'Yes' : 'No',
            valueClassName: user.kyc.completed
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
          { label: 'Tier:', value: user.kyc.tier },
          {
            label: 'Account Verified:',
            value: user.kyc.verified ? 'Yes' : 'No',
            valueClassName: user.kyc.verified
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
          { label: 'BVN:', value: user.personal.bvn },
          { label: 'NIN:', value: user.personal.nin },
          { label: 'Document type:', value: user.kyc.documentType },
          {
            label: 'Document verified:',
            value: user.kyc.documentVerified ? 'Yes' : 'No',
            valueClassName: user.kyc.documentVerified
              ? 'text-[#2F9E44]'
              : 'text-[#E08A3C]',
          },
        ]}
      />
      <div className='mt-3 rounded-[12px] bg-[#F6F6F6] px-4'>
        <KycPhotoReveal photoUrl={user.kyc.photoUrl} />
      </div>
    </DetailSection>
  )
}
