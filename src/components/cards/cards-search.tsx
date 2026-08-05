import SearchIcon from '@/assets/svgs/SearchIcon'
import { Spinner } from '@/components/ui/spinner'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { CardCurrency } from '@/types/card'

const CARD_CURRENCIES: CardCurrency[] = ['USD', 'NGN', 'GBP', 'EUR']
const DISABLED_CURRENCIES: CardCurrency[] = ['GBP', 'EUR']

interface CardsSearchProps {
  value: string
  onChange: (value: string) => void
  currency: CardCurrency | 'all'
  onCurrencyChange: (currency: CardCurrency | 'all') => void
  loading?: boolean
}

export function CardsSearch({
  value,
  onChange,
  currency,
  onCurrencyChange,
  loading = false,
}: CardsSearchProps) {
  return (
    <div className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6 sm:flex-row sm:items-end'>
      <div className='flex flex-1 flex-col gap-3'>
        <h2 className='text-lg font-semibold text-foreground'>
          Last 4 digits
        </h2>
        <div className='relative'>
          <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-black'>
            <span className='size-5'>
              <SearchIcon />
            </span>
          </span>
          <input
            type='text'
            inputMode='numeric'
            maxLength={4}
            value={value}
            onChange={(e) =>
              onChange(e.target.value.replace(/\D/g, '').slice(0, 4))
            }
            placeholder='e.g. 1234'
            aria-label='Search by card last 4 digits'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-13 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
          {loading && (
            <span className='absolute inset-y-0 right-5 grid place-items-center text-muted-foreground'>
              <Spinner className='size-5' />
            </span>
          )}
        </div>
      </div>

      <div className='flex flex-col gap-3 sm:w-48'>
        <h2 className='text-lg font-semibold text-foreground'>Currency</h2>
        <Select
          value={currency}
          onValueChange={(v) => onCurrencyChange((v ?? 'all') as CardCurrency | 'all')}
        >
          <SelectTrigger
            aria-label='Filter by currency'
            className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
          >
            <SelectValue placeholder='Select Currency'>
              {(v: string | null) => (v && v !== 'all' ? v : 'All Currencies')}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All Currencies</SelectItem>
            {CARD_CURRENCIES.map((c) => (
              <SelectItem
                key={c}
                value={c}
                disabled={DISABLED_CURRENCIES.includes(c)}
              >
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
