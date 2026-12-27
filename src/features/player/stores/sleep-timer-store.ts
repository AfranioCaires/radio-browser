import { create } from 'zustand'

import { usePlayerStore } from './player-store'

interface SleepTimerState {
  minutes: number
  remaining: number
  setMinutes: (minutes: number) => void
}

const MINUTE_MS = 60_000

let ticker: ReturnType<typeof setInterval> | undefined

export const useSleepTimerStore = create<SleepTimerState>()((set) => ({
  minutes: 0,
  remaining: 0,
  setMinutes: (minutes) => {
    clearInterval(ticker)
    set({ minutes, remaining: minutes })
    if (minutes === 0) return

    const endsAt = Date.now() + minutes * MINUTE_MS

    ticker = setInterval(() => {
      const remaining = Math.max(0, Math.round((endsAt - Date.now()) / MINUTE_MS))
      set({ remaining })
      if (remaining > 0) return

      clearInterval(ticker)
      usePlayerStore.getState().pause()
      set({ minutes: 0 })
    }, MINUTE_MS)
  },
}))
