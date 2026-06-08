import { type ReactNode } from 'react'

interface AuthHeadingProps {
  title: string
  subtitle: ReactNode
}

export function AuthHeading({ title, subtitle }: AuthHeadingProps) {
  return (
    <div className='mb-7 sm:mb-[54px] text-center'>
      <h1 className='text-xl sm:text-2xl font-bold tracking-[-4%] leading-[100%] text-foreground'>
        {title}
      </h1>
      <p className='mx-auto mt-2 sm:mt-4 max-w-[310px] font-semibold text-[13px] sm:text-[15px] leading-[-4%] text-muted-foreground'>
        {subtitle}
      </p>
    </div>
  )
}
