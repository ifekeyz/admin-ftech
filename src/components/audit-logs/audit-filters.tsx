import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { DatePicker } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { AUDIT_ACTIONS } from './audit-logs.data'

export interface AuditFilterValues {
  search: string
  startDate?: Date
  endDate?: Date
  action: string
}

const EMPTY: AuditFilterValues = {
  search: '',
  startDate: undefined,
  endDate: undefined,
  action: '',
}

interface AuditFiltersProps {
  onApply: (values: AuditFilterValues) => void
  onReset: () => void
}

export function AuditFilters({ onApply, onReset }: AuditFiltersProps) {
  const [values, setValues] = useState<AuditFilterValues>(EMPTY)
  const [expanded, setExpanded] = useState(false)

  const set = <K extends keyof AuditFilterValues>(
    key: K,
    value: AuditFilterValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }))

  const handleReset = () => {
    setValues(EMPTY)
    onReset()
  }

  return (
    <div className='flex flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
      {/* Mobile-only collapse toggle */}
      <button
        type='button'
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className='flex items-center justify-between outline-none lg:hidden'
      >
        <span className='text-lg font-semibold text-foreground'>Filters</span>
        <ChevronDown
          className={cn(
            'size-5 text-muted-foreground transition-transform',
            expanded && 'rotate-180',
          )}
        />
      </button>

      <div
        className={cn(
          'flex-col gap-6 lg:flex',
          expanded ? 'flex' : 'hidden',
        )}
      >
        <div className='grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto_auto]'>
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
                value={values.search}
                onChange={(e) => set('search', e.target.value)}
                placeholder='Search by User,'
                aria-label='Search audit logs'
                className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
              />
            </div>
          </div>

          <div className='flex flex-col gap-3'>
            <h2 className='text-lg font-semibold text-foreground'>Date Range</h2>
            <div className='flex gap-3'>
              <DatePicker
                value={values.startDate}
                onChange={(d) => set('startDate', d)}
                placeholder='Start Date'
                ariaLabel='Start date'
                className='lg:w-[170px]'
              />
              <DatePicker
                value={values.endDate}
                onChange={(d) => set('endDate', d)}
                placeholder='End Date'
                ariaLabel='End date'
                className='lg:w-[170px]'
              />
            </div>
          </div>

          <div className='flex flex-col gap-3 lg:w-[200px]'>
            <h2 className='text-lg font-semibold text-foreground'>Action</h2>
            <Select
              value={values.action}
              onValueChange={(v) => set('action', v ?? '')}
            >
              <SelectTrigger
                aria-label='Filter by action'
                className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
              >
                <SelectValue placeholder='Select Status' />
              </SelectTrigger>
              <SelectContent>
                {AUDIT_ACTIONS.map((action) => (
                  <SelectItem key={action} value={action}>
                    {action}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='flex flex-col gap-4 sm:flex-row sm:justify-end'>
          <button
            type='button'
            onClick={() => onApply(values)}
            className='rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            Apply Filters
          </button>
          <button
            type='button'
            onClick={handleReset}
            className='rounded-full border border-navy-700 bg-card px-12 py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
