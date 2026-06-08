import { type ReactNode } from 'react'
import { Logo } from '@/components/brand/logo'
import { cn } from '@/lib/utils'

interface AuthLayoutProps {
  children: ReactNode
  className?: string
}

export function AuthLayout({ children, className }: AuthLayoutProps) {
  return (
    <main className='flex min-h-svh items-center justify-center bg-white px-4 py-10'>
      <div
        className={cn(
          'w-full max-w-[623px] rounded-[24px] sm:rounded-[36px] bg-card p-4 shadow-[0px_2px_14.6px_0px_#00000040] sm:px-[46px] sm:pt-[46px] sm:pb-[58px]',
          className
        )}
      >
        <div className='flex items-center justify-center rounded-[20px] bg-navy-700 px-6 py-8'>
          <div className='py-4 flex items-center justify-center'>
            <Logo wordmarkClassName='text-white' />
          </div>
        </div>
        <div className='px-2 pt-7 sm:pt-9 sm:px-3'>{children}</div>
      </div>
    </main>
  )
}
