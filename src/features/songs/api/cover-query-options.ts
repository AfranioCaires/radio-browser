import { queryOptions, skipToken } from '@tanstack/react-query'

import type { Song } from '../lib/song'
import { findCover } from './find-cover'

export function coverQueryOptions(song: Song | null, homeCountry: string) {
  return queryOptions({
    queryKey: ['cover', song?.artist, song?.title, homeCountry],
    queryFn: song ? () => findCover(song, homeCountry) : skipToken,
    staleTime: Infinity,
    retry: false,
    // Offline it must fail at once: the song waits for this answer to show up.
    networkMode: 'always',
  })
}
