import { useNavigate } from '@tanstack/react-router'

import { usePlayerStore } from '@/features/player/stores/player-store'
import type { Station } from '@/features/stations/lib/station'

export function useSharedStation(station: Station) {
  const navigate = useNavigate()
  const play = usePlayerStore((state) => state.play)

  return {
    listen: () => {
      play(station, [])
      void navigate({ to: '/' })
    },
  }
}
