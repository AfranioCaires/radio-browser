import { useTranslation } from '@/features/i18n/hooks/use-translation'

import type { SavedSong } from '../lib/song'
import { FoundSong } from './found-song'

export function PastSong({ song }: { song: SavedSong }) {
  const { t } = useTranslation()
  const { station } = song

  return (
    <FoundSong
      song={song}
      caption={station && t('songPlayedOn', { name: station.name })}
    />
  )
}
