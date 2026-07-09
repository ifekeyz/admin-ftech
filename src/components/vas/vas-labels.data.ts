import type { VasFlag, VasService, VasTxnStatus } from '@/types/vas'

export const VAS_SERVICE_LABELS: Record<VasService, string> = {
  airtime: 'Airtime',
  data: 'Data',
  electricity: 'Electricity',
  cable: 'Cable TV',
  betting: 'Betting',
  bills: 'Bills',
  exam_pins: 'Exam Pins',
}

export const VAS_SERVICES = Object.keys(VAS_SERVICE_LABELS) as VasService[]

export const VAS_STATUS_LABELS: Record<VasTxnStatus, string> = {
  success: 'Success',
  failed: 'Failed',
  pending: 'Pending',
}

export const VAS_STATUSES = Object.keys(VAS_STATUS_LABELS) as VasTxnStatus[]

export const VAS_STATUS_BADGE_STYLES: Record<VasTxnStatus, string> = {
  success: 'bg-green-100 text-green-700',
  failed: 'bg-destructive/10 text-destructive',
  pending: 'bg-amber-100 text-amber-700',
}

export const VAS_FLAG_LABELS: Record<VasFlag, string> = {
  velocity: 'Velocity Burst',
  velocity_retry: 'Rapid Retry',
  fanout: 'Amount Fan-out',
  out_of_pattern: 'Out-of-pattern',
  new_beneficiary: 'New Beneficiary Spike',
}

export const VAS_FLAG_BADGE_STYLES: Record<VasFlag, string> = {
  velocity: 'bg-red-100 text-red-700',
  velocity_retry: 'bg-amber-100 text-amber-700',
  fanout: 'bg-red-100 text-red-700',
  out_of_pattern: 'bg-amber-100 text-amber-700',
  new_beneficiary: 'bg-amber-100 text-amber-700',
}
