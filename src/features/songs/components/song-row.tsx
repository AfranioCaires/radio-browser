import type { SavedSong } from '../lib/song'
import { SongSummary } from './song-summary'

interface SongRowProps {
  song: SavedSong
  onClick: () => void
}

export function SongRow({ song, onClick }: SongRowProps) {
  return (
    <li className='group/row'>
      <button
        type='button'
        onClick={onClick}
        className='relative -mx-3 flex h-17 w-[calc(100%+24px)] items-center gap-3.5 rounded-xl px-3 text-left -outline-offset-2 after:absolute after:right-3 after:bottom-0 after:left-[74px] after:h-px after:bg-separator group-last/row:after:hidden hover:bg-glass hover:after:hidden active:bg-glass'
      >
        <SongSummary song={song} coverClassName='size-12 rounded-lg text-base' />
      </button>
    </li>
  )
}
