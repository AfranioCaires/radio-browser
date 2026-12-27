import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'
import type { Station } from '@/features/stations/lib/station'

import { coverQueryOptions } from '../api/cover-query-options'
import { songQueryOptions } from '../api/song-query-options'
import { isSameSong, type SavedSong } from '../lib/song'
import { useSongHistoryStore } from '../stores/song-history-store'

const VISIBLE_HISTORY = 2

export function useSongSearch(station: Station) {
  const { songs, remember } = useSongHistoryStore()
  const { homeCountry } = useSettings().settings
  const [isRetrying, setRetrying] = useState(false)
  const { data, dataUpdatedAt, isFetchedAfterMount, refetch } = useQuery({
    ...songQueryOptions(station.id),
    refetchOnMount: 'always',
  })
  const song = (isFetchedAfterMount && data) || null
  const { data: cover, isPending } = useQuery(coverQueryOptions(song, homeCountry))
  const isSearching = !isFetchedAfterMount || isRetrying || (song !== null && isPending)

  const found = useMemo<SavedSong | null>(
    () =>
      song && !isSearching
        ? { ...song, ...cover, station, foundAt: dataUpdatedAt }
        : null,
    [song, cover, station, isSearching, dataUpdatedAt],
  )

  useEffect(() => {
    if (found) remember(found)
  }, [found, remember])

  return {
    song: found,
    isSearching,
    history: songs.filter((item) => !isSameSong(item, found)).slice(0, VISIBLE_HISTORY),
    retry: async () => {
      setRetrying(true)
      await refetch()
      setRetrying(false)
    },
  }
}
