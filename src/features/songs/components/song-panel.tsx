import type { Station } from '@/features/stations/lib/station'

import { useSongSearch } from '../hooks/use-song-search'
import { FoundSong } from './found-song'
import { MissingSong } from './missing-song'
import { SongHistory } from './song-history'
import { SongSearching } from './song-searching'

export function SongPanel({ station }: { station: Station }) {
  const { song, isSearching, history } = useSongSearch(station)

  return (
    <div aria-live='polite' className='grid min-h-[292px] content-center'>
      {isSearching && <SongSearching station={station} />}
      {song && <FoundSong song={song} station={station} />}
      {!isSearching && !song && <MissingSong />}
      {!isSearching && history.length > 0 && <SongHistory songs={history} />}
    </div>
  )
}
