import { useMutation } from '@tanstack/react-query'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { findSimilarStation } from '@/features/stations/api/find-similar-station'
import { toast } from '@/lib/toast'

import { usePlayerStore } from '../stores/player-store'

export function usePlaySimilar() {
  const { t } = useTranslation()

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const { station, failedIds } = usePlayerStore.getState()
      return station && findSimilarStation(station, failedIds)
    },
    onSuccess: (station) => {
      if (!station) return toast(t('noSimilarFound'))
      usePlayerStore.getState().play(station)
    },
    onError: () => toast(t('noSimilarFound')),
  })

  return { playSimilar: () => mutate(), isSearching: isPending }
}
