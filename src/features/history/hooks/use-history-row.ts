import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useHaptics } from '@/features/settings/hooks/use-haptics'
import { useStationCard } from '@/features/stations/hooks/use-station-card'
import type { Station } from '@/features/stations/lib/station'

import type { HistoryEntry } from '../lib/history-entry'
import { useHistoryStore } from '../stores/history-store'
import { useSwipeToRemove } from './use-swipe-to-remove'

export function useHistoryRow({ station, playedAt }: HistoryEntry, queue: Station[]) {
  const { t, locale } = useTranslation()
  const { vibrate } = useHaptics()
  const card = useStationCard(station, queue)
  const removeEntry = useHistoryStore((state) => state.remove)
  const remove = () => removeEntry(station.id)
  const time = new Date(playedAt).toLocaleTimeString(locale, { timeStyle: 'short' })

  return {
    ...card,
    ...useSwipeToRemove(remove, vibrate),
    remove,
    removeLabel: t('removeFromHistory', { name: card.name }),
    time: card.isActive ? t('playing') : time,
  }
}
