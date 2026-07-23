import { Logo } from '@/components/brand/logo'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface ErrorFallbackViewProps {
  message: string
  onReset: () => void
}

export function ErrorFallbackView({
  message,
  onReset,
}: ErrorFallbackViewProps) {
  return (
    <main
      role='alert'
      className='flex min-h-svh items-center justify-center bg-white px-4 py-10'
    >
      <div className='w-full max-w-110 rounded-[24px] bg-card p-8 text-center shadow-[0px_2px_14.6px_0px_#00000040] sm:rounded-[36px] sm:p-10'>
        <Logo markOnly className='justify-center' />

        <span className='mx-auto mt-7 grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive'>
          <span className='size-7'>
            <WarningIcon />
          </span>
        </span>

        <h1 className='mt-5 text-xl font-bold text-foreground sm:text-2xl'>
          Something went wrong
        </h1>
        <p className='mx-auto mt-2 max-w-xs text-sm text-muted-foreground'>
          An unexpected error occurred. You can try reloading the page.
        </p>

        <pre className='mt-5 max-h-32 overflow-auto rounded-[10px] bg-muted px-4 py-3 text-left text-xs whitespace-pre-wrap text-muted-foreground'>
          {message}
        </pre>

        <button
          type='button'
          onClick={onReset}
          className='mt-7 w-full rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Reload
        </button>
      </div>
    </main>
  )
}
