import { cn } from '@/lib/utils'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { FilterPanel } from '@/components/common'
import { Spinner } from '@/components/ui/spinner'
import {
  DATE_RANGE_PRESETS,
  DATE_RANGE_PRESET_LABEL,
  type DateRangePreset,
} from './transactions.data'

interface FailedPendingFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  range: DateRangePreset
  onRangeChange: (value: DateRangePreset) => void
  onReset: () => void
  loading?: boolean
}

export function FailedPendingFilters({
  search,
  onSearchChange,
  range,
  onRangeChange,
  onReset,
  loading = false,
}: FailedPendingFiltersProps) {
  return (
    <FilterPanel>
      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Search</h2>
          <div className='relative'>
            <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-black'>
              <span className='size-5'>
                <SearchIcon />
              </span>
            </span>
            <input
              type='search'
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder='Search by user, amount or reference (min. 3 characters)'
              aria-label='Search transactions'
              className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-13 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
            />
            {loading && (
              <span className='absolute inset-y-0 right-5 grid place-items-center text-muted-foreground'>
                <Spinner className='size-5' />
              </span>
            )}
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Date Range</h2>
          <div
            role='radiogroup'
            aria-label='Filter by date range'
            className='flex flex-wrap gap-2'
          >
            {DATE_RANGE_PRESETS.map((preset) => (
              <button
                key={preset}
                type='button'
                role='radio'
                aria-checked={range === preset}
                onClick={() => onRangeChange(preset)}
                className={cn(
                  'rounded-full px-4 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
                  range === preset
                    ? 'bg-navy-700 text-white'
                    : 'border border-[#D2D2D2] bg-card text-foreground hover:bg-muted'
                )}
              >
                {DATE_RANGE_PRESET_LABEL[preset]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className='flex justify-end'>
        <button
          type='button'
          onClick={onReset}
          className='rounded-full border border-navy-700 bg-card px-12 py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Reset
        </button>
      </div>
    </FilterPanel>
  )
}
