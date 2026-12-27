import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { usePlayerStore } from '@/features/player/stores/player-store'
import { createStation } from '@/test/create-station'

import { useHistoryStore } from '../stores/history-store'
import { useHistoryRecorder } from './use-history-recorder'

const getIds = () => useHistoryStore.getState().entries.map(({ station }) => station.id)
const play = (id: string) =>
  act(() =>
    usePlayerStore.setState({ station: createStation({ id }), status: 'playing' }),
  )
const wait = (time: number) => act(() => vi.advanceTimersByTime(time))

beforeEach(() => {
  vi.useFakeTimers()
  useHistoryStore.setState({ entries: [] })
})
afterEach(() => vi.useRealTimers())

it('only remembers stations that played for ten seconds', () => {
  renderHook(useHistoryRecorder)

  play('skipped')
  wait(9_000)
  play('listened')
  wait(9_000)
  expect(getIds()).toEqual([])

  wait(1_000)
  expect(getIds()).toEqual(['listened'])
})
