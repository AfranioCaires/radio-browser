import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface SettingsGroupProps {
  title: string
  className?: string
  children: ReactNode
}

export function SettingsGroup({ title, className, children }: SettingsGroupProps) {
  return (
    <section className={cn('mb-4.5', className)}>
      <h3 className='px-3.5 pb-2 text-[13px]/[18px] font-medium text-muted-foreground'>
        {title}
      </h3>
      <div className='overflow-clip rounded-[14px] bg-muted'>{children}</div>
    </section>
  )
}
