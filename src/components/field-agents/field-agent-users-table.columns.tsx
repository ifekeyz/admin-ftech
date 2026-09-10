import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { cn } from '@/lib/utils'
import { type OnboardedUserRow } from './field-agents.data'

export const FIELD_AGENT_USER_COLUMNS: ResponsiveColumn<OnboardedUserRow>[] = [
  {
    key: 'name',
    header: 'Name',
    primary: true,
    headerClassName: 'w-[200px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.name} />,
  },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    headerClassName: 'w-[260px]',
    cellClassName: 'truncate text-muted-foreground',
    render: (r) => r.email,
  },
  {
    key: 'phoneNumber',
    header: 'Phone',
    collapsible: true,
    headerClassName: 'w-[160px] whitespace-nowrap',
    cellClassName: 'truncate',
    render: (r) => r.phoneNumber,
  },
  {
    key: 'kycTier',
    header: 'KYC Tier',
    headerClassName: 'w-[110px] whitespace-nowrap',
    render: (r) => r.kycTier,
  },
  {
    key: 'kycVerified',
    header: 'KYC Verified',
    collapsible: true,
    headerClassName: 'w-[120px] whitespace-nowrap',
    render: (r) => (
      <span
        className={cn(
          'font-medium',
          r.kycVerified ? 'text-[#2F9E44]' : 'text-[#3A3A3A]',
        )}
      >
        {r.kycVerified ? 'Yes' : 'No'}
      </span>
    ),
  },
  {
    key: 'accountType',
    header: 'Account Type',
    headerClassName: 'w-[130px] whitespace-nowrap',
    render: (r) => r.accountType,
  },
  {
    key: 'isCompleted',
    header: 'Onboarding',
    headerClassName: 'w-[130px] whitespace-nowrap',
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
    headerClassName: 'w-[110px] whitespace-nowrap',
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
    key: 'virtualAccountCurrencies',
    header: 'Virtual Accounts',
    collapsible: true,
    headerClassName: 'w-[248px]',
    render: (r) =>
      r.virtualAccountCurrencies.length > 0 ? (
        <div className='flex flex-wrap gap-1'>
          {r.virtualAccountCurrencies.map((currency) => (
            <span
              key={currency}
              className='rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700'
            >
              {currency}
            </span>
          ))}
        </div>
      ) : (
        <span className='text-muted-foreground'>None</span>
      ),
  },
  {
    key: 'createdAt',
    header: 'Joined',
    collapsible: true,
    headerClassName: 'w-[130px] whitespace-nowrap',
    cellClassName: 'truncate',
    render: (r) => r.createdAt,
  },
]
