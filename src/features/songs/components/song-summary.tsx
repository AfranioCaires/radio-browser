import type { SavedSong } from '../lib/song'
import { SongCover } from './song-cover'

interface SongSummaryProps {
  song: SavedSong
  coverClassName: string
}

export function SongSummary({ song, coverClassName }: SongSummaryProps) {
  return (
    <>
      <SongCover song={song} className={coverClassName} />
      <span className='min-w-0 flex-1'>
        <span dir='auto' className='block truncate font-medium'>
          {song.title}
        </span>
        <span
          dir='auto'
          className='block truncate text-[13px]/[18px] text-muted-foreground'
        >
          {song.artist}
        </span>
      </span>
    </>
  )
}
