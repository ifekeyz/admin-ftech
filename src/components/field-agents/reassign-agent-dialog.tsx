import { useMemo, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { InlineError } from '@/components/common'
import { Spinner } from '@/components/ui/spinner'
import SearchIcon from '@/assets/svgs/SearchIcon'
import { useFieldAgentReport, useReassignFieldAgent } from '@/hooks'

interface ReassignAgentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userId: string
  userName: string
  /** Current agent's accountManagerIdentity — excluded from the picker. */
  currentAgentIdentity?: string
  currentAgentName?: string
  onReassigned?: () => void
}

export function ReassignAgentDialog({
  open,
  onOpenChange,
  userId,
  userName,
  currentAgentIdentity,
  currentAgentName,
  onReassigned,
}: ReassignAgentDialogProps) {
  const [selected, setSelected] = useState('')
  const [search, setSearch] = useState('')

  const agentsQuery = useFieldAgentReport({ page: 1, limit: 100 }, { enabled: open })
  const reassign = useReassignFieldAgent()

  const options = useMemo(() => {
    const agents = agentsQuery.data?.items ?? []
    const term = search.trim().toLowerCase()
    return agents
      .filter((agent) => agent.accountManagerIdentity !== currentAgentIdentity)
      .map((agent) => ({
        value: agent.accountManagerIdentity,
        name: agent.fullName.trim(),
        identity: agent.accountManagerIdentity,
        sublabel: [agent.position, agent.state].filter(Boolean).join(' · '),
      }))
      .filter((option) =>
        term
          ? `${option.name} ${option.identity} ${option.sublabel}`
              .toLowerCase()
              .includes(term)
          : true,
      )
  }, [agentsQuery.data, currentAgentIdentity, search])

  const close = (next: boolean) => {
    if (!next) {
      setSelected('')
      setSearch('')
      reassign.reset()
    }
    onOpenChange(next)
  }

  const confirm = () => {
    if (!selected) return
    reassign.mutate(
      { userId, newAccountManagerIdentity: selected },
      {
        onSuccess: () => {
          setSelected('')
          setSearch('')
          onReassigned?.()
          onOpenChange(false)
        },
      },
    )
  }

  return (
    <Dialog.Root open={open} onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[460px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-8',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-lg font-bold text-foreground'>
            Reassign field agent
          </Dialog.Title>
          <Dialog.Description className='mt-1 text-sm text-muted-foreground'>
            Move <span className='font-semibold text-foreground'>{userName}</span> to a
            different field agent
            {currentAgentName ? ` (currently ${currentAgentName})` : ''}.
          </Dialog.Description>

          <div className='mt-5 flex flex-col gap-2'>
            <span className='text-sm font-semibold text-foreground'>New agent</span>

            <div className='relative'>
              <span className='pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center text-muted-foreground'>
                <span className='size-4'>
                  <SearchIcon />
                </span>
              </span>
              <input
                type='search'
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder='Search agents by name or ID'
                aria-label='Search field agents'
                className='h-11 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] pr-9 pl-10 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
              />
              {agentsQuery.isFetching && (
                <span className='absolute inset-y-0 right-3.5 grid place-items-center text-muted-foreground'>
                  <Spinner className='size-4' />
                </span>
              )}
            </div>

            <ul className='flex max-h-56 flex-col gap-1 overflow-y-auto rounded-[8px] border border-[#F1F1F1] p-1.5'>
              {agentsQuery.isLoading ? (
                <li className='flex items-center justify-center gap-2 px-3 py-6 text-sm text-muted-foreground'>
                  <Spinner className='size-4' />
                  Loading agents…
                </li>
              ) : agentsQuery.isError ? (
                <li className='flex flex-col items-center gap-2 px-3 py-6 text-sm text-muted-foreground'>
                  Could not load agents.
                  <button
                    type='button'
                    onClick={() => agentsQuery.refetch()}
                    className='font-medium text-brand-600 outline-none hover:text-brand-700'
                  >
                    Retry
                  </button>
                </li>
              ) : options.length === 0 ? (
                <li className='px-3 py-6 text-center text-sm text-muted-foreground'>
                  {search.trim()
                    ? 'No agents match your search.'
                    : 'No other field agents available.'}
                </li>
              ) : (
                options.map((option) => {
                  const isSelected = option.value === selected
                  return (
                    <li key={option.value}>
                      <button
                        type='button'
                        onClick={() => setSelected(option.value)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-[6px] px-3 py-2 text-left text-sm outline-none transition-colors',
                          isSelected
                            ? 'bg-brand-100 text-brand-800'
                            : 'hover:bg-muted',
                        )}
                      >
                        <span className='grid size-4 shrink-0 place-items-center'>
                          {isSelected && (
                            <Check className='size-4 text-brand-700' />
                          )}
                        </span>
                        <span className='min-w-0 flex-1'>
                          <span className='block truncate font-medium text-foreground'>
                            {option.name}
                          </span>
                          <span className='block truncate text-xs text-muted-foreground'>
                            {option.identity}
                            {option.sublabel ? ` · ${option.sublabel}` : ''}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })
              )}
            </ul>
          </div>

          <InlineError error={reassign.error} className='mt-4' />

          <div className='mt-6 grid grid-cols-2 gap-4'>
            <button
              type='button'
              onClick={() => close(false)}
              disabled={reassign.isPending}
              className='rounded-full border border-[#D2D2D2] bg-card py-3 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40 disabled:opacity-60'
            >
              Cancel
            </button>
            <button
              type='button'
              onClick={confirm}
              disabled={!selected || reassign.isPending}
              className='inline-flex items-center justify-center gap-2 rounded-full bg-navy-700 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
            >
              {reassign.isPending && <Spinner className='size-4' />}
              Reassign
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
