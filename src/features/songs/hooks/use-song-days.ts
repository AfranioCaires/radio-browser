import { useState } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { groupByDay } from '@/lib/group-by-day'
import { toastAction } from '@/lib/toast'

import { useSongHistoryStore } from '../stores/song-history-store'
import { useMissingCovers } from './use-missing-covers'

const UNDO_MS = 6_000

export function useSongDays() {
  const { t, locale } = useTranslation()
  const [now] = useState(Date.now)
  useMissingCovers()
  const { songs, isReady, replace } = useSongHistoryStore()

  return {
    days: groupByDay(songs, ({ foundAt }) => foundAt, now, locale),
    isEmpty: isReady && songs.length === 0,
    clear: () => {
      replace([])
      toastAction(t('songsCleared'), t('undo'), () => replace(songs), UNDO_MS)
    },
  }
}
