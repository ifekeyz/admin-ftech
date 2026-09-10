import { cn } from '@/lib/utils'

interface CampaignStatusBadgeProps {
  status: string
  className?: string
}

const TONE: Record<string, string> = {
  completed: 'bg-[#E7F6EC] text-[#2F9E44]',
  sent: 'bg-[#E7F6EC] text-[#2F9E44]',
  processing: 'bg-[#FFF4E2] text-[#F08C00]',
  queued: 'bg-[#FFF4E2] text-[#F08C00]',
  pending: 'bg-[#FFF4E2] text-[#F08C00]',
  failed: 'bg-destructive/10 text-destructive',
}

export function CampaignStatusBadge({ status, className }: CampaignStatusBadgeProps) {
  const tone = TONE[status?.toLowerCase()] ?? 'bg-muted text-foreground'
  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown'

  return (
    <span
      className={cn(
        'inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize',
        tone,
        className,
      )}
    >
      {label}
    </span>
  )
}
