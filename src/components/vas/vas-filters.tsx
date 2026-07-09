import { useState } from 'react'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { FilterPanel } from '@/components/common'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { VasService, VasTxnStatus } from '@/types/vas'
import {
  VAS_SERVICE_LABELS,
  VAS_SERVICES,
  VAS_STATUS_LABELS,
  VAS_STATUSES,
} from './vas-labels.data'
import { EMPTY_VAS_FILTERS, type VasFilterValues } from './vas.schemas'

interface VasFiltersProps {
  onApply: (values: VasFilterValues) => void
  onReset: () => void
  isApplying?: boolean
}

const triggerClass =
  'h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

export function VasFilters({
  onApply,
  onReset,
  isApplying = false,
}: VasFiltersProps) {
  const [values, setValues] = useState<VasFilterValues>(EMPTY_VAS_FILTERS)

  const set = <K extends keyof VasFilterValues>(
    key: K,
    value: VasFilterValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }))

  const handleReset = () => {
    setValues(EMPTY_VAS_FILTERS)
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
            placeholder='Search by txn ID, user, or biller'
            aria-label='Search VAS transactions'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Service</h2>
          <Select
            value={values.service}
            onValueChange={(v) =>
              set('service', (v ?? 'all') as VasFilterValues['service'])
            }
          >
            <SelectTrigger
              aria-label='Filter by service'
              className={triggerClass}
            >
              <SelectValue placeholder='All Services'>
                {(value: string | null) =>
                  value && value !== 'all'
                    ? VAS_SERVICE_LABELS[value as VasService]
                    : 'All Services'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Services</SelectItem>
              {VAS_SERVICES.map((service) => (
                <SelectItem key={service} value={service}>
                  {VAS_SERVICE_LABELS[service]}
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
              set('status', (v ?? 'all') as VasFilterValues['status'])
            }
          >
            <SelectTrigger
              aria-label='Filter by status'
              className={triggerClass}
            >
              <SelectValue placeholder='All Statuses'>
                {(value: string | null) =>
                  value && value !== 'all'
                    ? VAS_STATUS_LABELS[value as VasTxnStatus]
                    : 'All Statuses'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Statuses</SelectItem>
              {VAS_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {VAS_STATUS_LABELS[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <label className='flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground'>
          <Checkbox
            checked={values.flaggedOnly}
            onCheckedChange={(checked) => set('flaggedOnly', checked === true)}
          />
          <span>Flagged only</span>
        </label>

        <div className='flex flex-col gap-4 sm:flex-row'>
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
      </div>
    </FilterPanel>
  )
}
