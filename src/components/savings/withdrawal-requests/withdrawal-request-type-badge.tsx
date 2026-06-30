import type { WithdrawalRequestType } from '@/types/savings'

const TYPE_LABELS: Record<WithdrawalRequestType, string> = {
  'maturity-payout': 'Maturity Payout',
  'early-break': 'Early Break',
  partial: 'Partial',
  dispute: 'Dispute / Default',
}

interface WithdrawalRequestTypeBadgeProps {
  type: WithdrawalRequestType
}

export function WithdrawalRequestTypeBadge({ type }: WithdrawalRequestTypeBadgeProps) {
  return <span className='text-sm text-muted-foreground'>{TYPE_LABELS[type]}</span>
}
