import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { useFloatingDock } from '../hooks/use-floating-dock'
import { FloatingSearch } from './floating-search'
import { FloatingTabs } from './floating-tabs'

interface FloatingDockProps {
  isBesidePanel: boolean
  children: ReactNode
}

export function FloatingDock({ isBesidePanel, children }: FloatingDockProps) {
  const { isCollapsed, isSearchOpen, expand, closeSearch } = useFloatingDock()

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-2.5 bottom-2.5 z-20 flex justify-center gap-2.5 *:pointer-events-auto max-md:hidden',
        isBesidePanel && 'right-[368px]',
      )}
    >
      <FloatingTabs
        isCollapsed={isCollapsed}
        onExpand={expand}
        onNavigate={closeSearch}
      />
      {children}
      <FloatingSearch isOpen={isSearchOpen} />
    </div>
  )
}
