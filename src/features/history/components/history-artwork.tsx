import { PlayingBars } from '@/features/stations/components/playing-bars'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import type { Station } from '@/features/stations/lib/station'

interface HistoryArtworkProps {
  station: Station
  isCurrent: boolean
  isPlaying: boolean
}

export function HistoryArtwork({ station, isCurrent, isPlaying }: HistoryArtworkProps) {
  return (
    <span className='relative shrink-0'>
      <StationArtwork station={station} className='size-14 rounded-[10px] md:size-12' />
      {isCurrent && (
        <span className='absolute inset-0 grid place-items-center rounded-[10px] bg-black/50 text-white'>
          <PlayingBars moving={isPlaying} />
        </span>
      )}
    </span>
  )
}
