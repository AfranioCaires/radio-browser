import { useQuery } from '@tanstack/react-query'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { usePlayerStore } from '@/features/player/stores/player-store'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import type { Station } from '@/features/stations/lib/station'
import { toast } from '@/lib/toast'

import { songQueryOptions } from '../api/song-query-options'

const CHECK_AGAIN_MS = 60_000

export function useSongLookup(station: Station | null) {
  const { t } = useTranslation()
  const openSheet = useOverlayStore((state) => state.openSheet)
  const isPlaying = usePlayerStore((state) => state.status === 'playing')
  const { data } = useQuery({
    ...songQueryOptions(station?.id ?? ''),
    enabled: station !== null,
    refetchInterval: isPlaying && CHECK_AGAIN_MS,
  })
  const isUnavailable = data === null

  return {
    isUnavailable,
    openSong: () => {
      if (!station) return
      if (isUnavailable) return toast(t('songMissingBody'))

      openSheet({ type: 'song', station })
    },
  }
}
