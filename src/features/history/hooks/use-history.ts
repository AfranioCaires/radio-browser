import { useState } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { groupByDay } from '@/lib/group-by-day'
import { toastAction } from '@/lib/toast'

import { useHistoryStore } from '../stores/history-store'

const UNDO_MS = 6_000

export function useHistory() {
  const { t, locale } = useTranslation()
  const [now] = useState(Date.now)
  const { entries, isReady, replace } = useHistoryStore()

  return {
    days: groupByDay(entries, ({ playedAt }) => playedAt, now, locale),
    stations: entries.map(({ station }) => station),
    isEmpty: isReady && entries.length === 0,
    clear: () => {
      replace([])
      toastAction(t('historyCleared'), t('undo'), () => replace(entries), UNDO_MS)
    },
  }
}
