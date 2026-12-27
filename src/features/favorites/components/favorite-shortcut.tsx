import { StationArtwork } from '@/features/stations/components/station-artwork'
import { useStationCard } from '@/features/stations/hooks/use-station-card'
import type { Station } from '@/features/stations/lib/station'

interface FavoriteShortcutProps {
  station: Station
  queue: Station[]
}

export function FavoriteShortcut({ station, queue }: FavoriteShortcutProps) {
  const { name, play } = useStationCard(station, queue)

  return (
    <button
      type='button'
      onClick={play}
      className='flex shrink-0 pressable items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left hover:bg-glass'
    >
      <StationArtwork station={station} className='size-8 rounded-md text-[11px]' />
      <span dir='auto' className='truncate'>
        {name}
      </span>
    </button>
  )
}
