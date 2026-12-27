import type { SavedSong } from '../lib/song'
import { SongCover } from './song-cover'
import { SongLinks } from './song-links'

interface FoundSongProps {
  song: SavedSong
  caption?: string
}

export function FoundSong({ song, caption }: FoundSongProps) {
  return (
    <div className='grid justify-items-center text-center'>
      <SongCover
        song={song}
        className='mb-4 size-44 rounded-[14px] text-5xl shadow-floating'
      />
      <h3 className='text-[22px]/7 font-semibold tracking-[-0.02em] wrap-anywhere'>
        {song.title}
      </h3>
      <p className='text-base wrap-anywhere text-soft'>{song.artist}</p>
      {caption && (
        <p className='mt-0.5 text-[13px]/[18px] text-muted-foreground'>{caption}</p>
      )}
      <SongLinks song={song} />
    </div>
  )
}
