import { TruncateTooltip, type ResponsiveColumn } from '@/components/common'
import { DASH, formatDateTime } from '@/lib/utils'
import type { EmailCampaignLog } from '@/types/email-campaign'
import { CampaignStatusBadge } from './campaign-status-badge'

function logEmail(log: EmailCampaignLog): string {
  if (log.email) return log.email
  if (log.userId && typeof log.userId === 'object') return log.userId.email
  return DASH
}

export const CAMPAIGN_LOG_COLUMNS: ResponsiveColumn<EmailCampaignLog>[] = [
  {
    key: 'email',
    header: 'Recipient',
    primary: true,
    headerClassName: 'w-[320px]',
    cellClassName: 'max-w-[320px] text-muted-foreground',
    render: (row) => <TruncateTooltip value={logEmail(row)} />,
  },
  {
    key: 'status',
    header: 'Status',
    headerClassName: 'w-[130px] whitespace-nowrap',
    render: (row) => <CampaignStatusBadge status={row.status} />,
  },
  {
    key: 'sentAt',
    header: 'Sent at',
    collapsible: true,
    headerClassName: 'w-[190px] whitespace-nowrap',
    render: (row) => formatDateTime(row.sentAt ?? row.createdAt),
  },
]
