import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { Checkbox } from '@/components/ui/checkbox'
import { MaturitiesTable, MaturityDetailDrawer } from '@/components/savings'
import {
  MATURITY_ROWS,
  MATURITY_WINDOW_TOTAL,
} from '@/components/savings/savings.data'
import type { MaturityRow } from '@/types/savings'

const DAY_WINDOWS = [7, 30, 90] as const
type DayWindow = (typeof DAY_WINDOWS)[number]

export default function SavingsUpcomingWithdrawalsPage() {
  usePageHeader('Upcoming Withdrawals', 'See what is maturing or due for payout soon')
  const [window, setWindow] = useState<DayWindow>(30)
  const [exceptionsOnly, setExceptionsOnly] = useState(false)
  const [selected, setSelected] = useState<MaturityRow | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleView = (row: MaturityRow) => {
    setSelected(row)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Upcoming Withdrawals · Savings · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <div className='flex flex-wrap items-center justify-between gap-3 rounded-[12px] bg-card p-4'>
          <div className='flex items-center gap-2'>
            <span className='text-sm font-medium text-muted-foreground'>
              Window:
            </span>
            <div className='flex rounded-[8px] border border-[#D2D2D2] overflow-hidden'>
              {DAY_WINDOWS.map((d) => (
                <button
                  key={d}
                  type='button'
                  onClick={() => setWindow(d)}
                  className={`px-4 py-2 text-sm font-medium transition-colors outline-none ${
                    window === d
                      ? 'bg-navy-700 text-white'
                      : 'bg-card text-foreground hover:bg-muted'
                  }`}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>

          <label className='flex cursor-pointer items-center gap-2 text-sm font-medium'>
            <Checkbox
              checked={exceptionsOnly}
              onCheckedChange={(checked) => setExceptionsOnly(checked === true)}
            />
            <span>Show only plans that missed their payout</span>
          </label>
        </div>

        <MaturitiesTable
          rows={MATURITY_ROWS}
          windowTotal={{ ...MATURITY_WINDOW_TOTAL, windowDays: window }}
          exceptionsOnly={exceptionsOnly}
          onView={handleView}
          className='flex-1'
        />
      </div>

      <MaturityDetailDrawer
        row={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}
