import { type ResponsiveColumn } from '@/components/common'
import { Switch } from '@/components/ui/switch'
import { formatFullDate } from '@/lib/utils'
import type { AdminNotification } from '@/types/admin-notification'
import { ADMIN_NOTIFICATION_PURPOSE_LABEL } from './email-settings.data'

interface EmailSettingsColumnsOptions {
  onToggleActive: (recipient: AdminNotification, isActive: boolean) => void
  togglingId?: string | null
}

export function getEmailSettingsColumns({
  onToggleActive,
  togglingId,
}: EmailSettingsColumnsOptions): ResponsiveColumn<AdminNotification>[] {
  return [
    {
      key: 'fullName',
      header: 'Full Name',
      primary: true,
      headerClassName: 'w-[200px]',
      cellClassName: 'truncate',
      render: (r) => r.fullName,
    },
    {
      key: 'email',
      header: 'Email',
      headerClassName: 'w-[240px]',
      cellClassName: 'truncate',
      render: (r) => r.email,
    },
    {
      key: 'purpose',
      header: 'Purpose',
      collapsible: true,
      render: (r) => ADMIN_NOTIFICATION_PURPOSE_LABEL[r.purpose],
    },
    {
      key: 'isActive',
      header: 'Active',
      render: (r) => (
        <Switch
          checked={r.isActive}
          onCheckedChange={(checked) => onToggleActive(r, checked)}
          disabled={togglingId === r._id}
          aria-label={`Toggle ${r.fullName}`}
        />
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      collapsible: true,
      cellClassName: 'whitespace-nowrap',
      render: (r) => formatFullDate(r.createdAt),
    },
  ]
}
