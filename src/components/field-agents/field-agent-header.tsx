import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type {
  FieldAgentSummary,
  FieldAgentUserStats,
} from '@/types/field-agent'

interface FieldAgentHeaderProps {
  staff: FieldAgentSummary
  stats?: FieldAgentUserStats
}

export function FieldAgentHeader({ staff, stats }: FieldAgentHeaderProps) {
  const navigate = useNavigate()
  const [showBreakdowns, setShowBreakdowns] = useState(false)

  const tiles = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers },
        { label: 'Completed', value: stats.completedUsers },
        { label: 'Pending', value: stats.pendingUsers },
        { label: 'KYC Verified', value: stats.kycVerifiedUsers },
        { label: 'SafeHaven Users', value: stats.safeHavenUsers },
        { label: 'Conversion Rate', value: stats.conversionRate },
      ]
    : []

  const breakdowns = stats
    ? [
        {
          label: 'Account Types',
          items: [
            { key: 'Individual', value: stats.accountTypes.individual },
            { key: 'Business', value: stats.accountTypes.business },
          ],
        },
        {
          label: 'KYC Breakdown',
          items: [
            { key: 'None', value: stats.kycBreakdown.none },
            { key: 'Tier 1', value: stats.kycBreakdown.tier1 },
            { key: 'Tier 2', value: stats.kycBreakdown.tier2 },
            { key: 'Tier 3', value: stats.kycBreakdown.tier3 },
          ],
        },
        {
          label: 'Virtual Accounts',
          items: [
            { key: 'NGN', value: stats.virtualAccounts.ngn },
            { key: 'USD', value: stats.virtualAccounts.usd },
            { key: 'EUR', value: stats.virtualAccounts.eur },
            { key: 'GBP', value: stats.virtualAccounts.gbp },
          ],
        },
      ]
    : []

  return (
    <div className='rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='mb-5 flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back
        </button>
        <span className='text-muted-foreground'>/</span>
        <span className='text-sm font-semibold text-foreground'>
          {staff.fullName}
        </span>
      </div>

      <h2 className='text-2xl font-bold text-foreground'>{staff.fullName}</h2>
      <p className='mt-0.5 text-sm text-muted-foreground'>
        {staff.position} · {staff.state} · Agent ID:{' '}
        {staff.accountManagerIdentity}
      </p>

      {tiles.length > 0 && (
        <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6'>
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'
            >
              <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
                {tile.label}
              </span>
              <span className='text-lg font-bold text-foreground'>
                {tile.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {breakdowns.length > 0 && (
        <div className='mt-3'>
          <button
            type='button'
            onClick={() => setShowBreakdowns((value) => !value)}
            aria-expanded={showBreakdowns}
            className='inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 outline-none transition-colors hover:text-brand-700 focus-visible:text-brand-700'
          >
            {showBreakdowns ? 'Hide breakdown' : 'Show breakdown'}
            <ChevronDown
              className={cn(
                'size-4 transition-transform',
                showBreakdowns && 'rotate-180',
              )}
            />
          </button>

          {showBreakdowns && (
            <div className='mt-3 grid gap-3 sm:grid-cols-3'>
              {breakdowns.map((group) => (
                <div
                  key={group.label}
                  className='rounded-[10px] border border-[#F1F1F1] p-4'
                >
                  <span className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
                    {group.label}
                  </span>
                  <dl className='mt-2.5 flex flex-col gap-1.5'>
                    {group.items.map((item) => (
                      <div
                        key={item.key}
                        className='flex items-center justify-between text-sm'
                      >
                        <dt className='text-muted-foreground'>{item.key}</dt>
                        <dd className='font-semibold text-foreground'>
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
