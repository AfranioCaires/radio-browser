import { SwipeRow } from '@/components/ui/swipe-row/swipe-row'
import { SwipeRowTime } from '@/components/ui/swipe-row/swipe-row-time'

import { useSavedSongRow } from '../hooks/use-saved-song-row'
import type { SavedSong } from '../lib/song'
import { SongSummary } from './song-summary'

export function SavedSongRow({ song }: { song: SavedSong }) {
  const { time, removeLabel, open, remove } = useSavedSongRow(song)

  return (
    <SwipeRow removeLabel={removeLabel} onRemove={remove}>
      <button
        type='button'
        onClick={open}
        className='flex h-full min-w-0 flex-1 items-center gap-3.5 rounded-xl text-left -outline-offset-2'
      >
        <SongSummary
          song={song}
          coverClassName='size-14 rounded-[10px] text-base md:size-12'
        />
      </button>
      <SwipeRowTime time={time} removeLabel={removeLabel} onRemove={remove} />
    </SwipeRow>
  )
}
