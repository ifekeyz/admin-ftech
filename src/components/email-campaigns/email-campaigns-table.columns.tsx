import {
  StackedDateTime,
  TruncateTooltip,
  type ResponsiveColumn,
} from '@/components/common'
import type { EmailCampaign } from '@/types/email-campaign'
import { CampaignStatusBadge } from './campaign-status-badge'

export const EMAIL_CAMPAIGN_COLUMNS: ResponsiveColumn<EmailCampaign>[] = [
  {
    key: 'subject',
    header: 'Subject',
    primary: true,
    headerClassName: 'w-[280px]',
    cellClassName: 'max-w-[280px]',
    render: (row) => <TruncateTooltip value={row.subject} />,
  },
  {
    key: 'targetType',
    header: 'Audience',
    headerClassName: 'w-[150px] whitespace-nowrap',
    render: (row) =>
      row.targetType === 'all'
        ? 'All users'
        : `${row.targetUserIds?.length ?? 0} selected`,
  },
  {
    key: 'status',
    header: 'Status',
    headerClassName: 'w-[130px] whitespace-nowrap',
    render: (row) => <CampaignStatusBadge status={row.status} />,
  },
  {
    key: 'stats',
    header: 'Delivery',
    headerClassName: 'w-[200px] whitespace-nowrap',
    render: (row) => (
      <span className='text-sm'>
        <span className='font-semibold text-[#2F9E44]'>{row.stats.sent}</span>
        <span className='text-muted-foreground'> sent · </span>
        <span className='font-semibold text-destructive'>{row.stats.failed}</span>
        <span className='text-muted-foreground'> failed</span>
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Created',
    collapsible: true,
    headerClassName: 'w-[150px] whitespace-nowrap',
    render: (row) => <StackedDateTime value={row.createdAt} />,
  },
]
