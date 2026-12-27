import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { fadeVolume } from './fade-volume'

const createAudio = (volume: number) => ({ volume }) as HTMLMediaElement

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

it('stays quiet at first and reaches the exact volume at the end', () => {
  const audio = createAudio(0)
  fadeVolume(audio, 0.8, 1_000)

  vi.advanceTimersByTime(500)
  expect(audio.volume).toBeCloseTo(0.2)
  vi.advanceTimersByTime(500)
  expect(audio.volume).toBeCloseTo(0.8)
})

it('finishes on time even when the browser slows the timers down', async () => {
  const audio = createAudio(1)
  const { done } = fadeVolume(audio, 0, 1_000)
  vi.setSystemTime(Date.now() + 5_000)
  await vi.advanceTimersByTimeAsync(20)

  await done
  expect(audio.volume).toBe(0)
})

it('stops where it is when cancelled', () => {
  const audio = createAudio(0)
  const { cancel } = fadeVolume(audio, 1, 1_000)
  vi.advanceTimersByTime(500)
  cancel()
  const { volume } = audio
  vi.advanceTimersByTime(500)

  expect(audio.volume).toBe(volume)
})
