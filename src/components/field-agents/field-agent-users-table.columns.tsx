import { type ResponsiveColumn } from '@/components/common'
import { cn } from '@/lib/utils'
import { type OnboardedUserRow } from './field-agents.data'

export const FIELD_AGENT_USER_COLUMNS: ResponsiveColumn<OnboardedUserRow>[] = [
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    cellClassName: 'text-muted-foreground',
    render: (r) => r.email,
  },
  {
    key: 'phoneNumber',
    header: 'Phone',
    collapsible: true,
    render: (r) => r.phoneNumber,
  },
  { key: 'kycTier', header: 'KYC Tier', render: (r) => r.kycTier },
  {
    key: 'isCompleted',
    header: 'Onboarding',
    render: (r) => (
      <span
        className={cn(
          'font-medium',
          r.isCompleted ? 'text-[#2F9E44]' : 'text-[#F08C00]',
        )}
      >
        {r.isCompleted ? 'Completed' : 'Pending'}
      </span>
    ),
  },
  {
    key: 'hasSafeHavenAccount',
    header: 'SafeHaven',
    render: (r) => (
      <span
        className={cn(
          'font-medium',
          r.hasSafeHavenAccount ? 'text-[#2F9E44]' : 'text-[#3A3A3A]',
        )}
      >
        {r.hasSafeHavenAccount ? 'Yes' : 'No'}
      </span>
    ),
  },
  {
    key: 'createdAt',
    header: 'Joined',
    collapsible: true,
    render: (r) => r.createdAt,
  },
]
