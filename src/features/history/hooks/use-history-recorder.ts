import { useEffect, useEffectEvent } from 'react'

import { usePlayerStore } from '@/features/player/stores/player-store'

import { useHistoryStore } from '../stores/history-store'

const LISTENED_AFTER_MS = 10_000

export function useHistoryRecorder() {
  const station = usePlayerStore((state) => state.station)
  const isPlaying = usePlayerStore((state) => state.status === 'playing')
  const stationId = station?.id

  const remember = useEffectEvent(() => {
    if (station) useHistoryStore.getState().remember(station)
  })

  useEffect(() => {
    if (!isPlaying || !stationId) return

    const timer = setTimeout(() => remember(), LISTENED_AFTER_MS)
    return () => clearTimeout(timer)
  }, [isPlaying, stationId])
}
