import { queryOptions } from '@tanstack/react-query'

import { identifySong } from './identify-song'

export function songQueryOptions(stationId: string) {
  return queryOptions({
    queryKey: ['song', stationId],
    queryFn: () => identifySong({ data: { stationId } }),
    staleTime: 60_000,
    retry: false,
  })
}
