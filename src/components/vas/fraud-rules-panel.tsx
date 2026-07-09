import { useState } from 'react'
import { ActionSuccessDialog } from '@/components/common'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'
import type { FraudRule } from '@/types/vas'
import { EditFraudRuleDialog } from './edit-fraud-rule-dialog'
import type { EditFraudRuleValues } from './vas.schemas'

interface FraudRulesPanelProps {
  rules: FraudRule[]
  onChange: (rules: FraudRule[]) => void
}

export function FraudRulesPanel({ rules, onChange }: FraudRulesPanelProps) {
  const [editing, setEditing] = useState<FraudRule | null>(null)
  const [saved, setSaved] = useState(false)

  const toggleEnabled = (rule: FraudRule, enabled: boolean) => {
    onChange(rules.map((r) => (r.id === rule.id ? { ...r, enabled } : r)))
  }

  const handleSave = (values: EditFraudRuleValues) => {
    onChange(
      rules.map((r) =>
        r.id === editing?.id
          ? {
              ...r,
              params: values.params.map((p) => ({
                ...p,
                value: Number(p.value),
              })),
            }
          : r,
      ),
    )
    setEditing(null)
    setSaved(true)
  }

  return (
    <>
      <div className='flex flex-col gap-3'>
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={cn(
              'flex flex-col gap-3 rounded-[10px] border border-[#F1F1F1] bg-[#F6F6F6] p-4',
              !rule.enabled && 'opacity-60',
            )}
          >
            <div className='flex items-start justify-between gap-3'>
              <span className='text-sm font-semibold text-foreground'>
                {rule.name}
              </span>
              <Switch
                checked={rule.enabled}
                onCheckedChange={(checked) =>
                  toggleEnabled(rule, checked === true)
                }
                aria-label={`Toggle ${rule.name}`}
              />
            </div>

            <p className='text-xs text-muted-foreground'>{rule.trigger}</p>

            <div className='flex flex-col gap-2 rounded-[8px] bg-card px-3 py-2.5'>
              {rule.params.map((param) => (
                <div
                  key={param.key}
                  className='flex items-center justify-between gap-3 text-sm'
                >
                  <span className='text-muted-foreground'>{param.label}</span>
                  <span className='font-medium text-foreground'>
                    {param.value} {param.unit}
                  </span>
                </div>
              ))}
              <button
                type='button'
                onClick={() => setEditing(rule)}
                className='self-start text-sm font-medium text-brand-600 outline-none hover:underline'
              >
                Edit threshold{rule.params.length > 1 ? 's' : ''}
              </button>
            </div>

            <p className='text-xs text-muted-foreground'>
              Action on trigger: {rule.action}
            </p>
          </div>
        ))}
      </div>

      <EditFraudRuleDialog
        rule={editing}
        onOpenChange={(open) => !open && setEditing(null)}
        onSubmit={handleSave}
      />

      <ActionSuccessDialog
        open={saved}
        onOpenChange={setSaved}
        title='Rule Updated'
        description='The fraud rule threshold has been saved.'
      />
    </>
  )
}
