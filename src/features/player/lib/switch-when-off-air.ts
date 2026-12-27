import { findSimilarStation } from '@/features/stations/api/find-similar-station'
import type { Station } from '@/features/stations/lib/station'

import { usePlayerStore } from '../stores/player-store'

const MAX_ATTEMPTS = 3

/** Only replaces a station that was being heard. One that never played keeps its own notice. */
export function switchWhenOffAir(onSwitch: (from: Station, to: Station) => void) {
  let wasHeard = false
  let attempts = 0
  let lost: Station | null = null
  let replacement: Station | null = null

  const reset = () => {
    wasHeard = false
    attempts = 0
    lost = null
    replacement = null
  }

  const replace = async (station: Station) => {
    attempts += 1
    lost ??= station
    const similar = await findSimilarStation(
      station,
      usePlayerStore.getState().failedIds,
    ).catch(() => null)
    const current = usePlayerStore.getState()
    // The person may have chosen something else during the search.
    const isStillOff = current.station?.id === station.id && current.status === 'failed'
    if (!similar || !isStillOff) return

    replacement = similar
    current.play(similar)
  }

  return usePlayerStore.subscribe(({ station, status }, previous) => {
    if (!station || status === previous.status) return

    switch (status) {
      case 'paused':
        return reset()
      case 'connecting':
        if (station.id !== replacement?.id) reset()
        return
      case 'playing':
        if (lost && station.id === replacement?.id) onSwitch(lost, station)
        reset()
        wasHeard = true
        return
      case 'failed':
        // Without internet every station fails, so another one would not help.
        if (wasHeard && attempts < MAX_ATTEMPTS && navigator.onLine) void replace(station)
    }
  })
}
