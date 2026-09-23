import { type ResponsiveColumn } from '@/components/common'
import { Switch } from '@/components/ui/switch'
import type { TestUser } from '@/types/test-user'

interface TestUsersColumnsOptions {
  onToggleActive: (user: TestUser, isActive: boolean) => void
  togglingId?: string | null
}

export function getTestUsersColumns({
  onToggleActive,
  togglingId,
}: TestUsersColumnsOptions): ResponsiveColumn<TestUser>[] {
  return [
    {
      key: 'fullName',
      header: 'Full Name',
      primary: true,
      cellClassName: 'truncate',
      render: (r) => r.fullName,
    },
    {
      key: 'email',
      header: 'Email',
      cellClassName: 'truncate',
      render: (r) => r.email,
    },
    {
      key: 'isActive',
      header: 'Active',
      render: (r) => (
        <Switch
          checked={r.isActive ?? true}
          onCheckedChange={(checked) => onToggleActive(r, checked)}
          disabled={togglingId === r._id}
          aria-label={`Toggle ${r.fullName}`}
        />
      ),
    },
  ]
}
