import type { ReactNode } from 'react'

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className='min-w-[26px] rounded-md border border-border px-1.5 text-center font-sans text-xs/[18px] text-muted-foreground'>
      {children}
    </kbd>
  )
}
