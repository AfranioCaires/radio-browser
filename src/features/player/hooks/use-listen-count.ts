import { useEffect, useRef } from 'react'

import { countListen } from '@/features/stations/api/count-listen'

import { usePlayerStore } from '../stores/player-store'

export function useListenCount() {
  const stationId = usePlayerStore((state) => state.station?.id)
  const isPlaying = usePlayerStore((state) => state.status === 'playing')
  const countedId = useRef<string>(undefined)

  useEffect(() => {
    if (!isPlaying || !stationId || stationId === countedId.current) return

    countedId.current = stationId
    void countListen(stationId)
  }, [isPlaying, stationId])
}
