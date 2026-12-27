import { useEffect } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'

import { findCover } from '../api/find-cover'
import { useSongHistoryStore } from '../stores/song-history-store'

export function useMissingCovers() {
  const { homeCountry } = useSettings().settings
  const addCover = useSongHistoryStore((state) => state.addCover)
  const song = useSongHistoryStore((state) =>
    state.songs.find(({ coverUrl }) => coverUrl === undefined),
  )

  // One at a time, because the search refuses many at once. After a failure it stops, and
  // the next visit goes on from the same song.
  useEffect(() => {
    if (!song) return

    let isCurrent = true
    findCover(song, homeCountry).then(
      (cover) => isCurrent && addCover(song, cover ?? { coverUrl: '' }),
      () => {},
    )
    return () => {
      isCurrent = false
    }
  }, [song, homeCountry, addCover])
}
