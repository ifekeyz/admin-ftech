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
import type { CardStatus } from '@/types/card'
import { CARD_STATUS_LABELS, CARD_STATUSES } from './card-labels.data'
import { EMPTY_CARD_FILTERS, type CardFilterValues } from './card.schemas'

interface CardsFiltersProps {
  onApply: (values: CardFilterValues) => void
  onReset: () => void
  isApplying?: boolean
}

const triggerClass =
  'h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

export function CardsFilters({
  onApply,
  onReset,
  isApplying = false,
}: CardsFiltersProps) {
  const [values, setValues] = useState<CardFilterValues>(EMPTY_CARD_FILTERS)

  const set = <K extends keyof CardFilterValues>(
    key: K,
    value: CardFilterValues[K],
  ) => setValues((prev) => ({ ...prev, [key]: value }))

  const handleReset = () => {
    setValues(EMPTY_CARD_FILTERS)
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
            placeholder='Search by card last 4, cardholder, or owner'
            aria-label='Search cards'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>
      </div>

      <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Type</h2>
          <Select
            value={values.type}
            onValueChange={(v) =>
              set('type', (v ?? 'all') as CardFilterValues['type'])
            }
          >
            <SelectTrigger
              aria-label='Filter by card type'
              className={triggerClass}
            >
              <SelectValue placeholder='All Types'>
                {(value: string | null) =>
                  value === 'naira'
                    ? 'Naira'
                    : value === 'dollar'
                      ? 'Dollar'
                      : 'All Types'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Types</SelectItem>
              <SelectItem value='naira'>Naira</SelectItem>
              <SelectItem value='dollar'>Dollar</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Form</h2>
          <Select
            value={values.form}
            onValueChange={(v) =>
              set('form', (v ?? 'all') as CardFilterValues['form'])
            }
          >
            <SelectTrigger
              aria-label='Filter by card form'
              className={triggerClass}
            >
              <SelectValue placeholder='All Forms'>
                {(value: string | null) =>
                  value === 'virtual'
                    ? 'Virtual'
                    : value === 'physical'
                      ? 'Physical'
                      : 'All Forms'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Forms</SelectItem>
              <SelectItem value='virtual'>Virtual</SelectItem>
              <SelectItem value='physical'>Physical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Status</h2>
          <Select
            value={values.status}
            onValueChange={(v) =>
              set('status', (v ?? 'all') as CardFilterValues['status'])
            }
          >
            <SelectTrigger
              aria-label='Filter by status'
              className={triggerClass}
            >
              <SelectValue placeholder='All Statuses'>
                {(value: string | null) =>
                  value && value !== 'all'
                    ? CARD_STATUS_LABELS[value as CardStatus]
                    : 'All Statuses'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Statuses</SelectItem>
              {CARD_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {CARD_STATUS_LABELS[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className='flex flex-col gap-3'>
          <h2 className='text-lg font-semibold text-foreground'>Owner type</h2>
          <Select
            value={values.ownerType}
            onValueChange={(v) =>
              set('ownerType', (v ?? 'all') as CardFilterValues['ownerType'])
            }
          >
            <SelectTrigger
              aria-label='Filter by owner type'
              className={triggerClass}
            >
              <SelectValue placeholder='All Owners'>
                {(value: string | null) =>
                  value === 'individual'
                    ? 'Individual'
                    : value === 'business'
                      ? 'Business'
                      : 'All Owners'
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Owners</SelectItem>
              <SelectItem value='individual'>Individual</SelectItem>
              <SelectItem value='business'>Business</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <label className='flex cursor-pointer items-center gap-2 text-sm font-medium text-foreground'>
          <Checkbox
            checked={values.expiringSoon}
            onCheckedChange={(checked) => set('expiringSoon', checked === true)}
          />
          <span>Expiring soon</span>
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
