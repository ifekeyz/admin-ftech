import { type LinkedDevice } from './users.data'

interface LinkedDevicesProps {
  devices: LinkedDevice[]
  onRevoke: (device: LinkedDevice) => void
}

export function LinkedDevices({ devices, onRevoke }: LinkedDevicesProps) {
  return (
    <div className='flex flex-col gap-3 rounded-[12px] bg-[#F6F6F6] p-4'>
      {devices.map((device) => (
        <div
          key={device.id}
          className='flex items-center justify-between gap-4'
        >
          <div className='min-w-0'>
            <p className='truncate text-sm font-semibold text-foreground'>
              {device.name}
            </p>
            <p className='text-xs text-muted-foreground'>
              Last seen: {device.lastSeen}
            </p>
          </div>
          <button
            type='button'
            onClick={() => onRevoke(device)}
            className='shrink-0 rounded-full bg-navy-700 px-3 py-2 text-xs font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            Revoke Access
          </button>
        </div>
      ))}
    </div>
  )
}
