import { DetailSection, InfoCard } from '@/components/common'
import type { UserDetail } from './users.data'

interface UserWalletTabProps {
  user: UserDetail
}

export function UserWalletTab({ user }: UserWalletTabProps) {
  return (
    <DetailSection title='Wallet'>
      <InfoCard
        rows={[
          { label: 'Available Balance:', value: user.wallet.available },
          { label: 'Account Name:', value: user.wallet.accountName },
          { label: 'Account Number:', value: user.wallet.accountNumber },
          { label: 'Bank:', value: user.wallet.bankName },
        ]}
      />
    </DetailSection>
  )
}
