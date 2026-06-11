import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import { FEATURE_FLAGS, type FeatureFlag } from './settings.data'

export function FeatureFlags() {
  const [flags, setFlags] = useState<FeatureFlag[]>(FEATURE_FLAGS)

  const toggle = (id: string, enabled: boolean) => {
    console.log('[settings]', 'feature-flag', id, enabled)
    setFlags((prev) =>
      prev.map((flag) => (flag.id === id ? { ...flag, enabled } : flag)),
    )
  }

  return (
    <>
      <h2 className='text-xl font-bold text-foreground'>Feature Flags</h2>

      <div className='mt-6 overflow-x-auto'>
        <table className='w-full min-w-[420px] border-collapse text-sm sm:text-base'>
          <thead>
            <tr className='bg-brand-100 text-left text-foreground'>
              <th className='rounded-l-[8px] px-5 py-4 font-medium'>Feature Name</th>
              <th className='rounded-r-[8px] px-5 py-4 font-medium'>Status</th>
            </tr>
          </thead>
          <tbody>
            {flags.map((flag) => (
              <tr key={flag.id} className='border-b border-[#F1F1F1] last:border-0'>
                <td className='px-5 py-4 text-foreground'>{flag.name}</td>
                <td className='px-5 py-4'>
                  <Switch
                    checked={flag.enabled}
                    onCheckedChange={(checked) => toggle(flag.id, checked)}
                    aria-label={`Toggle ${flag.name}`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
