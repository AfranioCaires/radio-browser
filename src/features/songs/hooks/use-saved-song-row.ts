import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'

import type { SavedSong } from '../lib/song'
import { useSongHistoryStore } from '../stores/song-history-store'

export function useSavedSongRow(song: SavedSong) {
  const { t, locale } = useTranslation()
  const openSheet = useOverlayStore((state) => state.openSheet)
  const remove = useSongHistoryStore((state) => state.remove)

  return {
    time: new Date(song.foundAt).toLocaleTimeString(locale, { timeStyle: 'short' }),
    removeLabel: t('removeFromHistory', { name: song.title }),
    open: () => openSheet({ type: 'found-song', song }),
    remove: () => remove(song),
  }
}
