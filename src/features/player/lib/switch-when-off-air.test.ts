import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { findSimilarStation } from '@/features/stations/api/find-similar-station'
import type { Station } from '@/features/stations/lib/station'
import { createStation } from '@/test/create-station'
import { FakeAudio } from '@/test/fake-audio'

import { streamConnection, usePlayerStore } from '../stores/player-store'
import { switchWhenOffAir } from './switch-when-off-air'

vi.mock('@/features/stations/api/find-similar-station')

const [first, second, third] = ['a', 'b', 'c'].map((id) => createStation({ id })) as [
  Station,
  Station,
  Station,
]
const onSwitch = vi.fn()
const emit = (event: string) => FakeAudio.latest.emit(event)
const player = () => usePlayerStore.getState()
const wait = () => new Promise((resolve) => setTimeout(resolve))
let stop: () => void

beforeEach(() => {
  vi.stubGlobal('Audio', FakeAudio)
  vi.mocked(findSimilarStation).mockReset().mockResolvedValue(second)
  onSwitch.mockReset()
  usePlayerStore.setState(usePlayerStore.getInitialState(), true)
  streamConnection.preferences = { fadeSound: false, reconnect: false }
  stop = switchWhenOffAir(onSwitch)
})

afterEach(() => {
  stop()
  vi.restoreAllMocks()
})

it('plays a similar station and tells which one went off the air', async () => {
  player().play(first)
  emit('playing')
  emit('error')
  await wait()
  expect(player().station).toBe(second)
  expect(onSwitch).not.toHaveBeenCalled()

  emit('playing')
  expect(onSwitch).toHaveBeenCalledExactlyOnceWith(first, second)
})

it('goes on to another one when the similar station does not work', async () => {
  vi.mocked(findSimilarStation).mockResolvedValueOnce(second).mockResolvedValue(third)
  player().play(first)
  emit('playing')
  emit('error')
  await wait()
  emit('error')
  await wait()
  emit('playing')

  expect(onSwitch).toHaveBeenCalledExactlyOnceWith(first, third)
})

it('gives up after three stations', async () => {
  player().play(first)
  emit('playing')
  for (let count = 0; count < 5; count += 1) {
    emit('error')
    await wait()
  }

  expect(findSimilarStation).toHaveBeenCalledTimes(3)
  expect(player().status).toBe('failed')
})

it('leaves a station that never played alone', async () => {
  player().play(first)
  emit('error')
  await wait()

  expect(player().station).toBe(first)
})

it('does not switch without internet', async () => {
  vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
  player().play(first)
  emit('playing')
  emit('error')
  await wait()

  expect(player().station).toBe(first)
})

it('respects a choice made during the search', async () => {
  player().play(first)
  emit('playing')
  emit('error')
  player().play(third)
  await wait()

  expect(player().station).toBe(third)
})
