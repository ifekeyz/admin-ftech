import SearchIcon from '@/assets/svgs/SearchIcon'
import { Spinner } from '@/components/ui/spinner'

interface BusinessAccountsSearchProps {
  value: string
  onChange: (value: string) => void
  loading?: boolean
}

export function BusinessAccountsSearch({
  value,
  onChange,
  loading = false,
}: BusinessAccountsSearchProps) {
  return (
    <div className='flex flex-col gap-3'>
      <h2 className='text-lg font-semibold text-foreground'>Search</h2>
      <div className='relative'>
        <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-muted-foreground'>
          <span className='size-5 text-black'>
            <SearchIcon />
          </span>
        </span>
        <input
          type='search'
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='Search by business name, email or phone'
          aria-label='Search business accounts'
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
