import { queryOptions, useMutation, useQueryClient } from '@tanstack/react-query'
import { useSearch } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { usePlayerStore } from '@/features/player/stores/player-store'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { getRandomStations } from '@/features/stations/api/get-random-stations'
import { useIsMobile } from '@/hooks/use-is-mobile'
import { toast } from '@/lib/toast'

function surpriseQueryOptions(genre: string | undefined) {
  return queryOptions({
    queryKey: ['surprise', genre],
    queryFn: () => getRandomStations(genre),
    staleTime: Infinity,
  })
}

export function useSurprise() {
  const { t } = useTranslation()
  const { genre } = useSearch({ from: '/' })
  const isMobile = useIsMobile()
  const queryClient = useQueryClient()
  const options = surpriseQueryOptions(genre)

  const { mutate, isPending } = useMutation({
    mutationFn: () => queryClient.ensureQueryData(options),
    onSuccess: (stations) => {
      const [station] = stations
      if (!station) return toast(t('surpriseFailed'))

      usePlayerStore.getState().play(station, stations)
      if (isMobile) useOverlayStore.getState().setNowPlayingOpen(true)

      // The draw takes over a second, so the next one is made ahead.
      queryClient.removeQueries(options)
      void queryClient.prefetchQuery(options)
    },
    onError: () => toast(t('surpriseFailed')),
  })

  return { surprise: () => mutate(), isDrawing: isPending }
}
