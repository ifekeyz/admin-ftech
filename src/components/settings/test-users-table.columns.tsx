import { type ResponsiveColumn } from '@/components/common'
import type { TestUser } from '@/types/test-user'

export function getTestUsersColumns(): ResponsiveColumn<TestUser>[] {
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
  ]
}
