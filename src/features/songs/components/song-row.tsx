import { useTranslation } from '@/features/i18n/hooks/use-translation'

import type { SavedSong } from '../lib/song'
import { SongCover } from './song-cover'

interface SongRowProps {
  song: SavedSong
  hasTime?: boolean
  onClick: () => void
}

export function SongRow({ song, hasTime = false, onClick }: SongRowProps) {
  const { locale } = useTranslation()

  return (
    <li className='group/row'>
      <button
        type='button'
        onClick={onClick}
        className='relative -mx-3 flex h-17 w-[calc(100%+24px)] items-center gap-3.5 rounded-xl px-3 text-left -outline-offset-2 after:absolute after:right-3 after:bottom-0 after:left-[74px] after:h-px after:bg-border group-last/row:after:hidden hover:bg-glass hover:after:hidden active:bg-glass'
      >
        <SongCover song={song} className='size-12 rounded-lg text-base' />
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
        {hasTime && (
          <span className='shrink-0 text-[13px] text-muted-foreground tabular-nums'>
            {new Date(song.foundAt).toLocaleTimeString(locale, { timeStyle: 'short' })}
          </span>
        )}
      </button>
    </li>
  )
}
