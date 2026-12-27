import { useEffect } from 'react'

import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { usePlayerStore } from '../stores/player-store'

export function useMediaSession(station: Station) {
  const { name, details } = useStationLabels(station)
  const { iconUrl } = station

  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    navigator.mediaSession.metadata = new MediaMetadata({
      title: name,
      artist: details,
      artwork: iconUrl ? [{ src: iconUrl }] : [],
    })
  }, [name, details, iconUrl])

  useEffect(() => {
    if (!('mediaSession' in navigator)) return

    const { toggle, pause, step } = usePlayerStore.getState()
    const handlers: [MediaSessionAction, () => void][] = [
      ['play', toggle],
      ['pause', pause],
      ['stop', pause],
      ['previoustrack', () => step(-1)],
      ['nexttrack', () => step(1)],
    ]
    handlers.forEach(([action, run]) =>
      navigator.mediaSession.setActionHandler(action, run),
    )

    return () =>
      handlers.forEach(([action]) =>
        navigator.mediaSession.setActionHandler(action, null),
      )
  }, [])
}
