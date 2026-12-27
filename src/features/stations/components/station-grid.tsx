import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export const STATION_GRID_STYLES =
  'grid grid-cols-2 gap-x-3.5 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-7 md:@grid-4:grid-cols-4 md:@grid-5:grid-cols-5'

interface StationGridProps {
  isStale?: boolean
  children: ReactNode
}

export function StationGrid({ isStale = false, children }: StationGridProps) {
  return (
    <div
      className={cn(
        STATION_GRID_STYLES,
        'transition-opacity duration-150',
        isStale && 'opacity-45',
      )}
    >
      {children}
    </div>
  )
}
