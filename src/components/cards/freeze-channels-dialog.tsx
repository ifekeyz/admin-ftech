import { useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import type { CardChannel, CardLimits } from '@/types/card'
import { CARD_CHANNEL_LABELS, DEFAULT_CARD_CHANNELS } from './card-labels.data'

interface FreezeChannelsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  channels: CardLimits['channels'] | undefined
  onSubmit: (channels: CardLimits['channels']) => void
}

export function FreezeChannelsDialog({
  open,
  onOpenChange,
  channels,
  onSubmit,
}: FreezeChannelsDialogProps) {
  const [values, setValues] = useState<CardLimits['channels']>(
    channels ?? DEFAULT_CARD_CHANNELS,
  )
  const [wasOpen, setWasOpen] = useState(open)

  if (open && !wasOpen) {
    setWasOpen(true)
    setValues(channels ?? DEFAULT_CARD_CHANNELS)
  } else if (!open && wasOpen) {
    setWasOpen(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 w-[calc(100%-2rem)] max-w-[420px] -translate-x-1/2 -translate-y-1/2',
            'rounded-[20px] bg-card px-6 py-8 shadow-[0px_2px_14.6px_0px_#00000040] outline-none sm:px-10',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
          )}
        >
          <Dialog.Title className='text-center text-xl font-bold text-foreground'>
            Freeze Channels
          </Dialog.Title>
          <Dialog.Description className='mx-auto mt-2 max-w-80 text-center text-sm font-medium text-muted-foreground'>
            Disable specific channels independently. The card stays active for
            any channel left enabled.
          </Dialog.Description>

          <div className='mt-7 flex flex-col gap-3'>
            {(Object.keys(CARD_CHANNEL_LABELS) as CardChannel[]).map(
              (channel) => (
                <label
                  key={channel}
                  className='flex items-center justify-between rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 py-3.5'
                >
                  <span className='text-sm font-medium text-foreground'>
                    {CARD_CHANNEL_LABELS[channel]}
                  </span>
                  <Checkbox
                    checked={values[channel]}
                    onCheckedChange={(checked) =>
                      setValues((prev) => ({
                        ...prev,
                        [channel]: checked === true,
                      }))
                    }
                  />
                </label>
              ),
            )}
          </div>

          <div className='mt-7 grid grid-cols-2 gap-4'>
            <Dialog.Close className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'>
              Cancel
            </Dialog.Close>
            <button
              type='button'
              onClick={() => onSubmit(values)}
              className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              Save Changes
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
