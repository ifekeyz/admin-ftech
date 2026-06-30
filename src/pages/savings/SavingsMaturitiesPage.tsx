import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { MaturitiesTable } from '@/components/savings'
import {
  MATURITY_ROWS,
  MATURITY_WINDOW_TOTAL,
} from '@/components/savings/savings.data'

const DAY_WINDOWS = [7, 30, 90] as const
type DayWindow = (typeof DAY_WINDOWS)[number]

export default function SavingsMaturitiesPage() {
  usePageHeader('Savings', 'Monitor and manage all savings plans')
  const [window, setWindow] = useState<DayWindow>(30)
  const [exceptionsOnly, setExceptionsOnly] = useState(false)

  return (
    <>
      <Helmet>
        <title>Maturities · Savings · Dasamonie</title>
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
            <input
              type='checkbox'
              checked={exceptionsOnly}
              onChange={(e) => setExceptionsOnly(e.target.checked)}
              className='size-4 accent-navy-700'
            />
            <span>Exceptions only (overdue &amp; unpaid)</span>
          </label>
        </div>

        <MaturitiesTable
          rows={MATURITY_ROWS}
          windowTotal={{ ...MATURITY_WINDOW_TOTAL, windowDays: window }}
          exceptionsOnly={exceptionsOnly}
          className='flex-1'
        />
      </div>
    </>
  )
}
