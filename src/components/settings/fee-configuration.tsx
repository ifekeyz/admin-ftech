import { useState } from 'react'
import { ActionSuccessDialog, ResponsiveTable } from '@/components/common'
import { FEE_CONFIG, type FeeRow } from './settings.data'
import { type EditFeeValues } from './settings.schemas'
import { EditFeeDialog } from './edit-fee-dialog'
import { FEE_COLUMNS } from './fee-configuration.columns'

export function FeeConfiguration() {
  const [editing, setEditing] = useState<FeeRow | null>(null)
  const [saved, setSaved] = useState(false)

  const handleSave = (values: EditFeeValues) => {
    console.log('[settings]', 'edit-fee', editing?.id, values)
    setEditing(null)
    setSaved(true)
  }

  return (
    <>
      <h2 className='text-xl font-bold text-foreground'>Fee Configuration</h2>

      <ResponsiveTable
        className='mt-6'
        columns={FEE_COLUMNS}
        rows={FEE_CONFIG}
        getRowKey={(r) => r.id}
        minWidth={560}
        headerClassName='font-medium'
        renderActions={(fee) => (
          <button
            type='button'
            onClick={() => setEditing(fee)}
            className='font-medium text-navy-700 outline-none transition-colors hover:text-navy-600 focus-visible:underline'
          >
            Edit
          </button>
        )}
      />

      <EditFeeDialog
        fee={editing}
        onOpenChange={(open) => !open && setEditing(null)}
        onSubmit={handleSave}
      />

      <ActionSuccessDialog
        open={saved}
        onOpenChange={setSaved}
        title='Changes Saved'
        description='The fee configuration has been updated.'
      />
    </>
  )
}
