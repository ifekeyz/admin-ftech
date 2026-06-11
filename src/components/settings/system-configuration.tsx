import { useState } from 'react'
import { ActionSuccessDialog } from '@/components/common'
import { SYSTEM_CONFIG, type SystemConfig } from './settings.data'
import { type EditSystemConfigValues } from './settings.schemas'
import { EditSystemConfigDialog } from './edit-system-config-dialog'

export function SystemConfiguration() {
  const [config, setConfig] = useState<SystemConfig>(SYSTEM_CONFIG)
  const [editOpen, setEditOpen] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = (values: EditSystemConfigValues) => {
    console.log('[settings]', 'edit-system-config', values)
    setConfig(values)
    setEditOpen(false)
    setSaved(true)
  }

  const rows = [
    { label: 'Session Timeout', value: config.sessionTimeout },
    { label: 'Max Login Attempts', value: config.maxLoginAttempts },
    { label: 'Approval Threshold', value: config.approvalThreshold },
  ]

  return (
    <>
      <div className='flex items-center justify-between gap-4'>
        <h2 className='text-xl font-bold text-foreground'>System Configuration</h2>
        <button
          type='button'
          onClick={() => setEditOpen(true)}
          className='rounded-full bg-navy-700 px-8 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Edit
        </button>
      </div>

      <div className='mt-6 overflow-x-auto'>
        <table className='w-full min-w-[420px] border-collapse text-sm sm:text-base'>
          <thead>
            <tr className='bg-brand-100 text-left text-foreground'>
              <th className='rounded-l-[8px] px-5 py-4 font-medium'>Feature Name</th>
              <th className='rounded-r-[8px] px-5 py-4 font-medium'>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className='border-b border-[#F1F1F1] last:border-0'>
                <td className='px-5 py-4 text-foreground'>{row.label}</td>
                <td className='px-5 py-4 text-foreground'>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditSystemConfigDialog
        open={editOpen}
        config={config}
        onOpenChange={setEditOpen}
        onSubmit={handleSave}
      />

      <ActionSuccessDialog
        open={saved}
        onOpenChange={setSaved}
        title='Changes Saved'
        description='The system configuration has been updated.'
      />
    </>
  )
}
