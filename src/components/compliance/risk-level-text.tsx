import { cn } from '@/lib/utils'
import { type RiskLevel } from './compliance.data'

const RISK_COLOR: Record<RiskLevel, string> = {
  High: 'text-[#E03131]',
  Medium: 'text-[#E08A3C]',
  Low: 'text-[#2F9E44]',
}

interface RiskLevelTextProps {
  level: RiskLevel
  className?: string
}

export function RiskLevelText({ level, className }: RiskLevelTextProps) {
  return (
    <span className={cn('font-medium', RISK_COLOR[level], className)}>
      {level}
    </span>
  )
}
