import type { ReactNode } from 'react'

import { STATION_GRID_STYLES } from '@/features/stations/components/station-grid'
import { cn } from '@/lib/cn'

const PHONE_STYLES =
  'max-md:-mx-4 max-md:-my-1 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:scrollbar-none max-md:overflow-x-auto max-md:px-4 max-md:py-1 max-md:*:w-[142px] max-md:*:shrink-0 max-md:*:snap-start'

// On wide screens only the stations that fill one row show.
const ONE_ROW_STYLES =
  'md:*:nth-[n+4]:hidden md:@grid-4:*:nth-4:block md:@grid-5:*:nth-5:block'

export function StationShelf({ children }: { children: ReactNode }) {
  return (
    <div className={cn(STATION_GRID_STYLES, PHONE_STYLES, ONE_ROW_STYLES)}>
      {children}
    </div>
  )
}
