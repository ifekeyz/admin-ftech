import { useState } from 'react'
import { ActionSuccessDialog } from '@/components/common'
import { FEE_CONFIG, type FeeRow } from './settings.data'
import { type EditFeeValues } from './settings.schemas'
import { EditFeeDialog } from './edit-fee-dialog'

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

      <div className='mt-6 overflow-x-auto'>
        <table className='w-full min-w-[560px] border-collapse text-sm sm:text-base'>
          <thead>
            <tr className='bg-brand-100 text-left text-foreground'>
              <th className='rounded-l-[8px] px-5 py-4 font-medium'>Transaction Type</th>
              <th className='px-5 py-4 font-medium'>Fee Type</th>
              <th className='px-5 py-4 font-medium'>Value</th>
              <th className='rounded-r-[8px] px-5 py-4 font-medium'>Action</th>
            </tr>
          </thead>
          <tbody>
            {FEE_CONFIG.map((fee) => (
              <tr key={fee.id} className='border-b border-[#F1F1F1] last:border-0'>
                <td className='px-5 py-4 text-foreground'>{fee.transactionType}</td>
                <td className='px-5 py-4 text-foreground'>{fee.feeType}</td>
                <td className='px-5 py-4 text-foreground'>{fee.value}</td>
                <td className='px-5 py-4'>
                  <button
                    type='button'
                    onClick={() => setEditing(fee)}
                    className='font-medium text-navy-700 outline-none transition-colors hover:text-navy-600 focus-visible:underline'
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
