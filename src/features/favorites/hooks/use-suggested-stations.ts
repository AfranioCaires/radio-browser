import { useQuery } from '@tanstack/react-query'

import { useSettings } from '@/features/settings/hooks/use-settings'
import { searchStations } from '@/features/stations/api/search-stations'

const SUGGESTIONS = { offset: 0, limit: 5 }

export function useSuggestedStations() {
  const country = useSettings().settings.homeCountry
  const { data } = useQuery({
    queryKey: ['suggested-stations', country],
    queryFn: ({ signal }) => searchStations({ country }, SUGGESTIONS, signal),
  })

  return data ?? []
}
