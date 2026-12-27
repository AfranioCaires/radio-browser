import { ScrollArea } from '@base-ui/react/scroll-area'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

interface PageScrollerProps {
  isBesidePanel: boolean
  className: string
  children: ReactNode
}

export function PageScroller({ isBesidePanel, className, children }: PageScrollerProps) {
  return (
    <ScrollArea.Root>
      <ScrollArea.Viewport
        render={<main />}
        data-scroll-restoration-id='main'
        className={cn('relative outline-none max-md:overflow-visible!', className)}
      >
        {children}
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        className={cn(
          'end-0.5! top-2 bottom-[calc(var(--dock)+8px)] z-10 flex w-3 justify-center opacity-0 transition-opacity delay-700 duration-300 hover:opacity-100 hover:delay-0 data-scrolling:opacity-100 data-scrolling:delay-0 max-md:hidden',
          isBesidePanel && 'end-[360px]!',
        )}
      >
        <ScrollArea.Thumb className='w-1.5 rounded-full bg-foreground/40 transition-[width] hover:w-2' />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  )
}
