import SearchIcon from '@/assets/svgs/SearchIcon'

interface WalletsSearchProps {
  value: string
  onChange: (value: string) => void
}

export function WalletsSearch({ value, onChange }: WalletsSearchProps) {
  return (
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
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder='Search by Name, User ID'
          aria-label='Search wallets'
          className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
        />
      </div>
    </div>
  )
}
