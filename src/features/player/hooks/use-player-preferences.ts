import { useEffect } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'
import { stationSchema } from '@/features/stations/lib/station'
import { readStorage, writeStorage } from '@/lib/storage'

import { streamConnection, usePlayerStore } from '../stores/player-store'

const LAST_STATION_KEY = 'radio-browser:last-station'

export function usePlayerPreferences() {
  const { fadeSound, reconnect, rememberStation } = useSettings().settings

  useEffect(() => {
    streamConnection.preferences = { fadeSound, reconnect }
  }, [fadeSound, reconnect])

  useEffect(() => {
    if (!rememberStation) return writeStorage(LAST_STATION_KEY, null)

    const lastStation = readStorage(
      LAST_STATION_KEY,
      (value) => stationSchema.nullable().parse(value),
      null,
    )
    if (lastStation) usePlayerStore.getState().restore(lastStation)

    return usePlayerStore.subscribe(({ station }, previous) => {
      if (station !== previous.station) writeStorage(LAST_STATION_KEY, station)
    })
  }, [rememberStation])
}
