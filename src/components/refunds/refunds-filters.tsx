import { useState } from 'react'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { DatePicker, FilterPanel } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { RefundStatus, RefundType } from '@/types/refund'
import {
  REFUND_STATUS_LABELS,
  REFUND_STATUSES,
  REFUND_TYPE_LABELS,
  REFUND_TYPES,
} from './refund-labels.data'
import {
  EMPTY_REFUND_FILTERS,
  type RefundFilterValues,
} from './refunds.schemas'

interface RefundsFiltersProps {
  onApply: (values: RefundFilterValues) => void
  onReset: () => void
  isApplying?: boolean
}

const triggerClass =
  'h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

export function RefundsFilters({
  onApply,
  onReset,
  isApplying = false,
}: RefundsFiltersProps) {
  const [values, setValues] = useState<RefundFilterValues>(EMPTY_REFUND_FILTERS)

  const set = <K extends keyof RefundFilterValues>(
    key: K,
    value: RefundFilterValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }))

  const handleReset = () => {
    setValues(EMPTY_REFUND_FILTERS)
    onReset()
  }

  return (
    <FilterPanel>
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
            placeholder='Search by refund ID, user, or original txn'
            aria-label='Search refunds'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Date Range</h2>
          <div className='flex gap-3'>
            <DatePicker
              value={values.startDate}
              onChange={(d) => set('startDate', d)}
              placeholder='Start Date'
              ariaLabel='Start date'
            />
            <DatePicker
              value={values.endDate}
              onChange={(d) => set('endDate', d)}
              placeholder='End Date'
              ariaLabel='End date'
            />
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Type</h2>
          <Select
            value={values.type}
            onValueChange={(v) =>
              set('type', (v ?? 'all') as RefundFilterValues['type'])
            }
          >
            <SelectTrigger aria-label='Filter by type' className={triggerClass}>
              <SelectValue placeholder='All Types'>
                {(value: string | null) =>
                  value && value !== 'all'
                    ? REFUND_TYPE_LABELS[value as RefundType]
                    : 'All Types'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Types</SelectItem>
              {REFUND_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {REFUND_TYPE_LABELS[type]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Status</h2>
          <Select
            value={values.status}
            onValueChange={(v) =>
              set('status', (v ?? 'all') as RefundFilterValues['status'])
            }
          >
            <SelectTrigger
              aria-label='Filter by status'
              className={triggerClass}
            >
              <SelectValue placeholder='All Statuses'>
                {(value: string | null) =>
                  value && value !== 'all'
                    ? REFUND_STATUS_LABELS[value as RefundStatus]
                    : 'All Statuses'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Statuses</SelectItem>
              {REFUND_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {REFUND_STATUS_LABELS[status]}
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
          disabled={isApplying}
          className='rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-70'
        >
          Apply Filters
        </button>
        <button
          type='button'
          onClick={handleReset}
          disabled={isApplying}
          className='rounded-full border border-navy-700 bg-card px-12 py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
        >
          Reset
        </button>
      </div>
    </FilterPanel>
  )
}
