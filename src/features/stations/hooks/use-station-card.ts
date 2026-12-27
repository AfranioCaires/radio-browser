import { isActive, usePlayerStore } from '@/features/player/stores/player-store'

import type { Station } from '../lib/station'
import { useStationLabels } from './use-station-labels'

export function useStationCard(station: Station, queue: Station[]) {
  const { name, details } = useStationLabels(station)
  const isCurrent = usePlayerStore((state) => state.station?.id === station.id)
  const isPlayerActive = usePlayerStore((state) => isActive(state.status))
  const hasFailed = usePlayerStore((state) => state.failedIds.includes(station.id))
  const play = usePlayerStore((state) => state.play)
  const toggle = usePlayerStore((state) => state.toggle)

  return {
    name,
    details,
    isCurrent,
    isActive: isCurrent && isPlayerActive,
    hasFailed,
    play: () => (isCurrent ? toggle() : play(station, queue)),
  }
}
