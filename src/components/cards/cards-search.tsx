import SearchIcon from '@/assets/svgs/SearchIcon'
import { Spinner } from '@/components/ui/spinner'

interface CardsSearchProps {
  value: string
  onChange: (value: string) => void
  loading?: boolean
}

export function CardsSearch({
  value,
  onChange,
  loading = false,
}: CardsSearchProps) {
  return (
    <div className='flex flex-col gap-3 rounded-[16px] bg-card p-5 sm:p-6'>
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
          onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 4))}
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
  )
}
