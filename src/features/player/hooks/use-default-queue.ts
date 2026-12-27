import { useEffect } from 'react'

import type { Station } from '@/features/stations/lib/station'

import { usePlayerStore } from '../stores/player-store'

export function useDefaultQueue(stations: Station[]) {
  const isQueueEmpty = usePlayerStore((state) => state.queue.length === 0)

  useEffect(() => {
    if (isQueueEmpty && stations.length > 0) usePlayerStore.setState({ queue: stations })
  }, [isQueueEmpty, stations])
}
