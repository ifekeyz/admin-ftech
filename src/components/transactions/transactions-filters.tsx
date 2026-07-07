import { useState } from 'react'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { DatePicker, FilterPanel } from '@/components/common'
import { Spinner } from '@/components/ui/spinner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  TXN_STATUS_FILTERS,
  TXN_STATUS_FILTER_LABEL,
  TXN_CHANNELS,
} from './transactions.data'

export interface TxnFilterValues {
  search: string
  startDate?: Date
  endDate?: Date
  status: string
  channel: string
}

const ALL = 'all'

const EMPTY: TxnFilterValues = {
  search: '',
  startDate: undefined,
  endDate: undefined,
  status: ALL,
  channel: ALL,
}

interface TransactionsFiltersProps {
  onApply: (values: TxnFilterValues) => void
  onReset: () => void
  isApplying?: boolean
}

const triggerClass =
  'h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

export function TransactionsFilters({
  onApply,
  onReset,
  isApplying = false,
}: TransactionsFiltersProps) {
  const [values, setValues] = useState<TxnFilterValues>(EMPTY)

  const set = <K extends keyof TxnFilterValues>(
    key: K,
    value: TxnFilterValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }))

  const handleReset = () => {
    setValues(EMPTY)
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
            placeholder='Search by user, amount or reference'
            aria-label='Search transactions'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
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
          <h2 className='text-lg font-semibold text-foreground'>Status</h2>
          <Select
            value={values.status}
            onValueChange={(v) => set('status', v ?? ALL)}
          >
            <SelectTrigger
              aria-label='Filter by status'
              className={triggerClass}
            >
              <SelectValue placeholder='Select Status'>
                {(value: string | null) =>
                  value && value !== ALL
                    ? TXN_STATUS_FILTER_LABEL[
                        value as keyof typeof TXN_STATUS_FILTER_LABEL
                      ]
                    : 'All Statuses'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All Statuses</SelectItem>
              {TXN_STATUS_FILTERS.map((status) => (
                <SelectItem key={status} value={status}>
                  {TXN_STATUS_FILTER_LABEL[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Channel</h2>
          <Select
            value={values.channel}
            onValueChange={(v) => set('channel', v ?? ALL)}
          >
            <SelectTrigger
              aria-label='Filter by channel'
              className={triggerClass}
            >
              <SelectValue placeholder='Select Channel'>
                {(value: string | null) =>
                  value && value !== ALL ? value : 'All Channels'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All Channels</SelectItem>
              {TXN_CHANNELS.map((channel) => (
                <SelectItem key={channel} value={channel}>
                  {channel}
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
          className='inline-flex items-center justify-center gap-2 rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-70'
        >
          {isApplying && <Spinner className='size-4' />}
          {isApplying ? 'Applying…' : 'Apply Filters'}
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
