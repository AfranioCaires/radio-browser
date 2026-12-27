import { PlayerBar } from '@/features/player/components/player-bar'
import { PlayerPanel } from '@/features/player/components/player-panel'
import { useMediaSession } from '@/features/player/hooks/use-media-session'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { useNavigation } from '../hooks/use-navigation'
import type { PlayerLayout } from '../lib/player-layout'

interface ActivePlayerProps {
  station: Station
  layout: PlayerLayout
}

export function ActivePlayer({ station, layout }: ActivePlayerProps) {
  const { isSidebarOpen } = useNavigation()
  useMediaSession(station)

  switch (layout) {
    case 'panel':
      return <PlayerPanel station={station} />
    case 'docked':
      return <PlayerBar station={station} className='relative min-w-0 flex-1' />
    case 'bar':
      return (
        <PlayerBar
          station={station}
          className={cn(
            'fixed inset-x-0 bottom-0 z-10 h-(--dock) md:inset-x-2.5 md:bottom-2.5',
            isSidebarOpen && 'md:left-[268px]',
          )}
        />
      )
  }
}
