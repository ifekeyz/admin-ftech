import { cn } from '@/lib/utils'
import type { RiskLevel } from '@/types/business'
import { RISK_LEVEL_COLORS } from './business-labels.data'

interface BusinessRiskTextProps {
  level: RiskLevel
  className?: string
}

export function BusinessRiskText({ level, className }: BusinessRiskTextProps) {
  return (
    <span className={cn('font-medium', RISK_LEVEL_COLORS[level], className)}>
      {level}
    </span>
  )
}
