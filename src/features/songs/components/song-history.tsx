import { Link } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'

import { useMissingCovers } from '../hooks/use-missing-covers'
import type { SavedSong } from '../lib/song'
import { SongRow } from './song-row'

export function SongHistory({ songs }: { songs: SavedSong[] }) {
  const { t } = useTranslation()
  const { openSheet, closeAll } = useOverlayStore()
  useMissingCovers()

  return (
    <section className='mt-5'>
      <header className='flex items-center justify-between text-[13px]/[18px] font-medium'>
        <h3 className='text-muted-foreground'>{t('foundBefore')}</h3>
        <Link
          to='/history'
          search={{ show: 'songs' }}
          onClick={closeAll}
          className='-mr-2 rounded-lg px-2 py-2.5'
        >
          {t('seeAll')}
        </Link>
      </header>
      <ul>
        {songs.map((song) => (
          <SongRow
            key={`${song.artist} ${song.title}`}
            song={song}
            onClick={() => openSheet({ type: 'found-song', song })}
          />
        ))}
      </ul>
    </section>
  )
}
