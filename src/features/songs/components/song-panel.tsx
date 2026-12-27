import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { useSongSearch } from '../hooks/use-song-search'
import { FoundSong } from './found-song'
import { MissingSong } from './missing-song'
import { SongHistory } from './song-history'
import { SongSearching } from './song-searching'

export function SongPanel({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const { song, isSearching, history, retry } = useSongSearch(station)

  return (
    <div aria-live='polite'>
      {isSearching && <SongSearching station={station} />}
      {song && <FoundSong song={song} caption={t('songPlayingOn', { name })} />}
      {!isSearching && !song && <MissingSong onRetry={retry} />}
      {!isSearching && history.length > 0 && <SongHistory songs={history} />}
    </div>
  )
}
