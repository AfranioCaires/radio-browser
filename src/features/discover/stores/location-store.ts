import { create } from 'zustand'

import type { Coordinates } from '@/features/stations/lib/coordinates'

export type LocationStatus = 'idle' | 'asking' | 'denied' | 'failed'

interface LocationState {
  position: Coordinates | null
  status: LocationStatus
  request: () => void
}

const TIMEOUT_MS = 15_000
const MAX_AGE_MS = 10 * 60_000

// About 1 km: enough to find stations, without telling the catalogue the exact address.
const roundCoordinate = (value: number) => Math.round(value * 100) / 100

export const useLocationStore = create<LocationState>()((set) => ({
  position: null,
  status: 'idle',
  request: () => {
    if (!('geolocation' in navigator)) return set({ status: 'failed' })

    set({ status: 'asking' })
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        set({
          status: 'idle',
          position: {
            latitude: roundCoordinate(coords.latitude),
            longitude: roundCoordinate(coords.longitude),
          },
        }),
      ({ code, PERMISSION_DENIED }) =>
        set({ status: code === PERMISSION_DENIED ? 'denied' : 'failed' }),
      { timeout: TIMEOUT_MS, maximumAge: MAX_AGE_MS },
    )
  },
}))
