import { useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useUsers, useDebounce } from '@/hooks'
import { Spinner } from '@/components/ui/spinner'
import { Checkbox } from '@/components/ui/checkbox'
import { mapUserToRow } from '@/components/users'
import SearchIcon from '@/assets/svgs/SearchIcon'
import type { NotificationRecipient } from '@/types/customer-notification'

interface CustomerPickerProps {
  selected: NotificationRecipient[]
  onChange: (selected: NotificationRecipient[]) => void
  ariaInvalid?: boolean
}

export function CustomerPicker({
  selected,
  onChange,
  ariaInvalid,
}: CustomerPickerProps) {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search.trim(), 400)

  const { data, isLoading, isFetching } = useUsers({
    page: 1,
    limit: 10,
    search: debouncedSearch || undefined,
  })

  const results = (data?.items ?? []).map(mapUserToRow)
  const selectedIds = new Set(selected.map((s) => s.id))

  const toggle = (id: string, name: string) => {
    if (selectedIds.has(id)) {
      onChange(selected.filter((s) => s.id !== id))
    } else {
      onChange([...selected, { id, name }])
    }
  }

  return (
    <div className='flex flex-col gap-3'>
      {selected.length > 0 && (
        <ul className='flex flex-wrap gap-2'>
          {selected.map((s) => (
            <li
              key={s.id}
              className='inline-flex items-center gap-1.5 rounded-full bg-brand-100 py-1 pr-1.5 pl-3 text-xs font-semibold text-brand-700'
            >
              {s.name}
              <button
                type='button'
                onClick={() => onChange(selected.filter((x) => x.id !== s.id))}
                aria-label={`Remove ${s.name}`}
                className='grid size-4 place-items-center rounded-full outline-none hover:bg-brand-200 focus-visible:ring-2 focus-visible:ring-brand-500/40'
              >
                <X className='size-3' />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className='relative'>
        <span className='pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-muted-foreground'>
          <span className='size-4'>
            <SearchIcon />
          </span>
        </span>
        <input
          type='search'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder='Search customers by name, email or phone'
          aria-label='Search customers'
          aria-invalid={ariaInvalid}
          className={cn(
            'h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-10 pl-10 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25',
            ariaInvalid && 'border-destructive',
          )}
        />
        {isFetching && (
          <span className='absolute inset-y-0 right-4 grid place-items-center text-muted-foreground'>
            <Spinner className='size-4' />
          </span>
        )}
      </div>

      <ul className='flex max-h-52 flex-col gap-1 overflow-y-auto rounded-[10px] border border-[#F1F1F1] p-1.5'>
        {isLoading ? (
          <li className='px-3 py-4 text-center text-sm text-muted-foreground'>
            Loading customers…
          </li>
        ) : results.length === 0 ? (
          <li className='px-3 py-4 text-center text-sm text-muted-foreground'>
            {debouncedSearch
              ? 'No customers match your search.'
              : 'Start typing to search customers.'}
          </li>
        ) : (
          results.map((r) => (
            <li key={r.id}>
              <label className='flex cursor-pointer items-center gap-3 rounded-[8px] px-3 py-2 text-sm hover:bg-muted'>
                <Checkbox
                  checked={selectedIds.has(r.id)}
                  onCheckedChange={() => toggle(r.id, r.name)}
                />
                <span className='min-w-0 flex-1 truncate text-foreground'>
                  {r.name}
                </span>
                <span className='shrink-0 truncate text-xs text-muted-foreground'>
                  {r.email}
                </span>
              </label>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
