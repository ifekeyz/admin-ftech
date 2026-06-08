import { type ReactNode } from 'react'

interface DetailSectionProps {
  title: string
  children: ReactNode
}

export function DetailSection({ title, children }: DetailSectionProps) {
  return (
    <section className='flex flex-col gap-3'>
      <h3 className='text-lg font-medium text-foreground'>{title}</h3>
      {children}
    </section>
  )
}
