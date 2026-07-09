import type { FraudActionType } from '@/types/vas'

export const FRAUD_ACTION_LABELS: Record<FraudActionType, string> = {
  hold: 'Hold transaction',
  'block-card': 'Block card',
  'place-pnd': 'Place PND',
  'suspend-vas': 'Suspend VAS access',
  dismiss: 'Dismiss (false positive)',
  escalate: 'Escalate to case',
}

export const FRAUD_ACTIONS: FraudActionType[] = [
  'hold',
  'block-card',
  'place-pnd',
  'suspend-vas',
  'dismiss',
  'escalate',
]

export const MAKER_CHECKER_FRAUD_ACTIONS = new Set<FraudActionType>([
  'block-card',
  'place-pnd',
  'suspend-vas',
])

export const DESTRUCTIVE_FRAUD_ACTIONS = new Set<FraudActionType>([
  'block-card',
  'suspend-vas',
])

export const REASON_MODAL_COPY: Partial<
  Record<
    FraudActionType,
    { title: string; label: string; confirmLabel: string }
  >
> = {
  'block-card': {
    title: 'Block Card',
    label: 'Reason for block:',
    confirmLabel: 'Submit for Approval',
  },
  'place-pnd': {
    title: 'Place PND',
    label: 'Reason for PND:',
    confirmLabel: 'Submit for Approval',
  },
  'suspend-vas': {
    title: 'Suspend VAS Access',
    label: 'Reason for suspension:',
    confirmLabel: 'Submit for Approval',
  },
  dismiss: {
    title: 'Dismiss Flag',
    label: 'Reason for dismissing as false positive:',
    confirmLabel: 'Dismiss',
  },
}
