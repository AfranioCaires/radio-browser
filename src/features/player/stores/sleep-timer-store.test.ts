import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { usePlayerStore } from './player-store'
import { useSleepTimerStore } from './sleep-timer-store'

const pause = vi.fn()

beforeEach(() => {
  vi.clearAllMocks()
  vi.useFakeTimers()
  usePlayerStore.setState({ pause })
})

afterEach(() => {
  useSleepTimerStore.getState().setMinutes(0)
  vi.useRealTimers()
})

it('counts down and pauses the radio at the end', () => {
  useSleepTimerStore.getState().setMinutes(15)

  vi.advanceTimersByTime(5 * 60_000)
  expect(useSleepTimerStore.getState().remaining).toBe(10)
  expect(pause).not.toHaveBeenCalled()

  vi.advanceTimersByTime(10 * 60_000)
  expect(pause).toHaveBeenCalledOnce()
  expect(useSleepTimerStore.getState()).toMatchObject({ minutes: 0, remaining: 0 })
})

it('can be cancelled', () => {
  useSleepTimerStore.getState().setMinutes(15)
  useSleepTimerStore.getState().setMinutes(0)

  vi.advanceTimersByTime(60 * 60_000)
  expect(pause).not.toHaveBeenCalled()
})
