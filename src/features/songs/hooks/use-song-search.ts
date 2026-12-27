import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

import type { Station } from '@/features/stations/lib/station'

import { songQueryOptions } from '../api/song-query-options'
import { useSongHistoryStore } from '../stores/song-history-store'

const VISIBLE_HISTORY = 3

export function useSongSearch(station: Station) {
  const { songs, remember } = useSongHistoryStore()
  const { data, isFetchedAfterMount } = useQuery({
    ...songQueryOptions(station.id),
    refetchOnMount: 'always',
  })
  const song = isFetchedAfterMount ? (data ?? null) : null

  useEffect(() => {
    if (song) remember(song)
  }, [song, remember])

  return {
    song,
    isSearching: !isFetchedAfterMount,
    history: songs
      .filter((item) => item.title !== song?.title || item.artist !== song?.artist)
      .slice(0, VISIBLE_HISTORY),
  }
}
