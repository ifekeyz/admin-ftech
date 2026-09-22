import { useState } from 'react'
import { Switch } from '@/components/ui/switch'
import {
  ConfirmActionDialog,
  ErrorState,
  InlineError,
  LoadingState,
} from '@/components/common'
import { useFeatureFlags, useUpdateFeatureFlag } from '@/hooks'
import type { FeatureFlag } from '@/types/feature-flag'

export function FeatureFlags() {
  const [pendingToggle, setPendingToggle] = useState<{
    flag: FeatureFlag
    enabled: boolean
  } | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)

  const { data: flags, isLoading, isError, error, refetch } = useFeatureFlags()
  const updateFlag = useUpdateFeatureFlag()

  const handleConfirm = async () => {
    if (!pendingToggle) return
    setActionError(null)
    try {
      await updateFlag.mutateAsync({
        id: pendingToggle.flag.id,
        payload: { enabled: pendingToggle.enabled },
      })
      setPendingToggle(null)
    } catch (err) {
      setActionError(err)
    }
  }

  return (
    <>
      <h2 className='text-xl font-bold text-foreground'>Feature Flags</h2>
      <p className='mt-1 text-sm text-muted-foreground'>
        Turning a feature on releases it to every user. Test user accounts
        always have access regardless of these toggles.
      </p>

      <div className='mt-6'>
        <InlineError error={actionError} />

        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : isLoading ? (
          <LoadingState label='Loading feature flags…' />
        ) : (
          <table className='w-full border-collapse text-sm sm:text-base'>
            <thead>
              <tr className='bg-brand-100 text-left text-foreground'>
                <th className='rounded-l-[8px] px-5 py-4 font-medium'>
                  Feature Name
                </th>
                <th className='px-5 py-4 font-medium'>Description</th>
                <th className='rounded-r-[8px] px-5 py-4 font-medium'>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {(flags ?? []).map((flag) => (
                <tr
                  key={flag.id}
                  className='border-b border-[#F1F1F1] last:border-0'
                >
                  <td className='px-5 py-4 font-semibold text-foreground'>
                    {flag.name}
                  </td>
                  <td className='px-5 py-4 text-muted-foreground'>
                    {flag.description}
                  </td>
                  <td className='px-5 py-4'>
                    <Switch
                      checked={flag.enabled}
                      disabled={
                        updateFlag.isPending &&
                        pendingToggle?.flag.id === flag.id
                      }
                      onCheckedChange={(checked) =>
                        setPendingToggle({ flag, enabled: checked })
                      }
                      aria-label={`Toggle ${flag.name}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmActionDialog
        open={pendingToggle !== null}
        onOpenChange={(open) => !open && setPendingToggle(null)}
        title={pendingToggle?.enabled ? 'Release to Public' : 'Disable Feature'}
        description={
          pendingToggle?.enabled
            ? `Are you sure you want to enable "${pendingToggle.flag.name}"? It will become available to every user.`
            : `Are you sure you want to disable "${pendingToggle?.flag.name}"? It will only remain available to test users.`
        }
        confirmLabel={pendingToggle?.enabled ? 'Enable' : 'Disable'}
        destructive={!pendingToggle?.enabled}
        isPending={updateFlag.isPending}
        onConfirm={handleConfirm}
      />
    </>
  )
}
