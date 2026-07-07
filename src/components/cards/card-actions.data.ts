import type { CardAction, CardStatus } from '@/types/card'

export const CARD_ACTION_LABELS: Record<CardAction, string> = {
  block: 'Block card',
  unblock: 'Unblock card',
  freeze: 'Freeze card',
  unfreeze: 'Unfreeze card',
  terminate: 'Terminate card',
  reissue: 'Reissue / replace',
  'adjust-limits': 'Adjust limits',
  'reset-pin': 'Reset PIN',
  'freeze-channels': 'Freeze channels',
}

export const MAKER_CHECKER_ACTIONS = new Set<CardAction>([
  'block',
  'unblock',
  'terminate',
  'reissue',
  'adjust-limits',
])

export const DESTRUCTIVE_CARD_ACTIONS = new Set<CardAction>([
  'block',
  'terminate',
])

export const REASON_MODAL_COPY: Partial<
  Record<CardAction, { title: string; label: string; confirmLabel: string }>
> = {
  block: {
    title: 'Block Card',
    label: 'Reason for block:',
    confirmLabel: 'Submit for Approval',
  },
  terminate: {
    title: 'Terminate Card',
    label: 'Reason for termination:',
    confirmLabel: 'Submit for Approval',
  },
  reissue: {
    title: 'Reissue / Replace Card',
    label: 'Reason (lost, stolen, damaged, expired):',
    confirmLabel: 'Submit for Approval',
  },
  freeze: {
    title: 'Freeze Card',
    label: 'Reason for freeze:',
    confirmLabel: 'Confirm Freeze',
  },
}

export function availableCardActions(status: CardStatus): CardAction[] {
  if (status === 'terminated') return []
  if (status === 'expired' || status === 'lost_stolen') return ['reissue']

  const actions: CardAction[] = []
  actions.push(status === 'blocked' ? 'unblock' : 'block')
  actions.push(status === 'frozen' ? 'unfreeze' : 'freeze')
  if (status !== 'blocked') actions.push('terminate')
  actions.push('reissue', 'adjust-limits', 'reset-pin', 'freeze-channels')
  return actions
}
