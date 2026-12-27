import { act, renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { countListen } from '@/features/stations/api/count-listen'
import { createStation } from '@/test/create-station'

import { usePlayerStore, type PlayerState } from '../stores/player-store'
import { useListenCount } from './use-listen-count'

vi.mock('@/features/stations/api/count-listen')

const setPlayer = (id: string, status: PlayerState['status']) =>
  act(() => usePlayerStore.setState({ station: createStation({ id }), status }))

it('counts a station once, when the sound starts', () => {
  renderHook(useListenCount)

  setPlayer('a', 'connecting')
  expect(countListen).not.toHaveBeenCalled()

  for (const status of ['playing', 'reconnecting', 'playing'] as const)
    setPlayer('a', status)
  setPlayer('b', 'playing')
  expect(vi.mocked(countListen).mock.calls).toEqual([['a'], ['b']])
})
