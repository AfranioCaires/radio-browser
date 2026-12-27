import type { Day } from '@/lib/group-by-day'

import type { SavedSong } from '../lib/song'
import { SavedSongRow } from './saved-song-row'

export function SongDaySection({ day }: { day: Day<SavedSong> }) {
  return (
    <section className='mb-5 md:mb-7'>
      <h2 className='mb-1 text-[13px]/[18px] font-medium text-muted-foreground'>
        {day.label}
      </h2>
      <ul>
        {day.entries.map((song) => (
          <SavedSongRow key={`${song.artist} ${song.title}`} song={song} />
        ))}
      </ul>
    </section>
  )
}
