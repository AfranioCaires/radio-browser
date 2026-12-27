import { Music } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'
import { getStationColor } from '@/features/stations/lib/station-color'

import type { Song } from '../lib/song'
import { getSongLinks } from '../lib/song-links'

interface FoundSongProps {
  song: Song
  station: Station
}

export function FoundSong({ song, station }: FoundSongProps) {
  const { name } = useStationLabels(station)

  return (
    <>
      <div className='mb-4 flex items-center gap-4'>
        <span
          aria-hidden
          className='grid size-22 shrink-0 place-items-center rounded-xl text-white'
          style={{ backgroundColor: getStationColor(song.title) }}
        >
          <Music className='size-8' />
        </span>
        <div className='min-w-0'>
          <h3 className='text-xl/[26px] font-semibold tracking-[-0.02em] wrap-anywhere'>
            {song.title}
          </h3>
          <p className='wrap-anywhere'>{song.artist}</p>
          <p className='truncate text-[13px]/[18px] text-muted-foreground'>{name}</p>
        </div>
      </div>
      <div className='grid grid-cols-3 gap-2'>
        {getSongLinks(song).map(({ label, url }) => (
          <Button
            key={label}
            variant='secondary'
            nativeButton={false}
            render={<a href={url} target='_blank' rel='noreferrer' />}
            className='px-2'
          >
            {label}
          </Button>
        ))}
      </div>
    </>
  )
}
