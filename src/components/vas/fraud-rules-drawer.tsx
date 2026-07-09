import { DetailDrawer } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { FraudRule } from '@/types/vas'
import { FraudRulesPanel } from './fraud-rules-panel'

interface FraudRulesDrawerProps {
  rules: FraudRule[]
  onChange: (rules: FraudRule[]) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FraudRulesDrawer({
  rules,
  onChange,
  open,
  onOpenChange,
}: FraudRulesDrawerProps) {
  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title='Fraud Rule Configuration'
    >
      <div className='h-full overflow-y-auto p-6 sm:py-8'>
        <header className='flex items-start justify-between gap-4'>
          <div>
            <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
              Fraud Rule Configuration
            </h2>
            <p className='mt-1 text-sm text-muted-foreground'>
              Tune the thresholds that auto-flag suspicious VAS transactions.
            </p>
          </div>
          <button
            type='button'
            onClick={() => onOpenChange(false)}
            aria-label='Close'
            className='grid shrink-0 place-items-center rounded-full text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
          >
            <span className='size-7'>
              <CloseIcon />
            </span>
          </button>
        </header>

        <div className='mt-7'>
          <FraudRulesPanel rules={rules} onChange={onChange} />
        </div>
      </div>
    </DetailDrawer>
  )
}
