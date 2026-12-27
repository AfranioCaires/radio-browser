import { Music } from 'lucide-react'

import { StationArtwork } from '@/features/stations/components/station-artwork'
import { getStationColor } from '@/features/stations/lib/station-color'
import { cn } from '@/lib/cn'

import type { SavedSong } from '../lib/song'

interface SongCoverProps {
  song: SavedSong
  className?: string
}

export function SongCover({ song, className }: SongCoverProps) {
  if (song.coverUrl) {
    return (
      <img
        src={song.coverUrl}
        alt=''
        className={cn('aspect-square shrink-0 bg-muted object-cover', className)}
      />
    )
  }
  if (song.station) {
    return <StationArtwork station={song.station} framed className={className} />
  }

  return (
    <span
      aria-hidden
      className={cn('grid shrink-0 place-items-center text-white', className)}
      style={{ backgroundColor: getStationColor(song.title) }}
    >
      <Music className='size-2/5' />
    </span>
  )
}
