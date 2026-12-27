import { create } from 'zustand'

import type { Station } from '@/features/stations/lib/station'

import { StreamConnection, type ConnectionStatus } from '../lib/stream-connection'

export interface PlayerState {
  station: Station | null
  status: ConnectionStatus
  queue: Station[]
  failedIds: string[]
  volume: number
  isMuted: boolean
  play: (station: Station, queue?: Station[]) => void
  toggle: () => void
  pause: () => void
  step: (direction: 1 | -1) => void
  restore: (station: Station) => void
  updateStation: (station: Station) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
}

const DEFAULT_VOLUME = 0.8

export const usePlayerStore = create<PlayerState>()((set, get) => ({
  station: null,
  status: 'paused',
  queue: [],
  failedIds: [],
  volume: DEFAULT_VOLUME,
  isMuted: false,

  play: (station, queue = get().queue) => {
    set({ station, queue })
    streamConnection.setVolume(get().isMuted ? 0 : get().volume)
    streamConnection.play(station.streamUrl)
  },

  toggle: () => {
    const { station, status, play, pause } = get()
    if (!station) return
    if (isActive(status)) return pause()

    play(station)
  },

  pause: () => streamConnection.pause(),

  step: (direction) => {
    const { station, queue, play } = get()
    if (!station || queue.length === 0) return

    const index = queue.findIndex(({ id }) => id === station.id)
    const start = index === -1 && direction === -1 ? 0 : index
    const next = queue[(start + direction + queue.length) % queue.length]
    if (next) play(next)
  },

  restore: (station) => {
    if (!get().station) set({ station })
  },

  updateStation: (station) => {
    if (get().station?.id === station.id) set({ station })
  },

  setVolume: (volume) => {
    streamConnection.setVolume(volume)
    set(volume === 0 ? { isMuted: true } : { volume, isMuted: false })
  },

  toggleMute: () => {
    const isMuted = !get().isMuted
    streamConnection.setVolume(isMuted ? 0 : get().volume)
    set({ isMuted })
  },
}))

export const streamConnection = new StreamConnection((status) => {
  const { station, failedIds } = usePlayerStore.getState()
  if (!station) return

  const others = failedIds.filter((id) => id !== station.id)
  usePlayerStore.setState({
    status,
    failedIds: status === 'failed' ? [...others, station.id] : others,
  })
})

export function isActive(status: ConnectionStatus) {
  return status !== 'paused' && status !== 'failed'
}

export function isConnecting(status: ConnectionStatus) {
  return status === 'connecting' || status === 'slow' || status === 'reconnecting'
}
