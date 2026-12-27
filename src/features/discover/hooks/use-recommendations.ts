import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

import { useFavoritesStore } from '@/features/favorites/stores/favorites-store'
import { useHistoryStore } from '@/features/history/stores/history-store'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { getRecommendedStations } from '@/features/stations/api/get-recommended-stations'

export function useRecommendations() {
  const country = useSettings().settings.homeCountry
  const [openedAt] = useState(Date.now)
  // What plays now waits for the next visit, so the row never pushes the list being read.
  const hasHistory = useHistoryStore(({ entries }) =>
    entries.some(({ playedAt }) => playedAt < openedAt),
  )
  const { data, isLoading } = useQuery({
    queryKey: ['recommendations', country],
    queryFn: ({ signal }) => {
      const heard = useHistoryStore.getState().entries.map(({ station }) => station)
      const known = [...heard, ...useFavoritesStore.getState().favorites]
      return getRecommendedStations({ heard, known, country }, signal)
    },
    enabled: hasHistory,
    staleTime: Infinity,
    gcTime: Infinity,
  })

  return { stations: hasHistory && data ? data : [], isLoading }
}
