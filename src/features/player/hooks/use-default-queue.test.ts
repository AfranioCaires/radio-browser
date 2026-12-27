import { renderHook } from '@testing-library/react'
import { beforeEach, expect, it } from 'vitest'

import { createStation } from '@/test/create-station'

import { usePlayerStore } from '../stores/player-store'
import { useDefaultQueue } from './use-default-queue'

const chosen = [createStation({ id: 'chosen' })]
const listed = [createStation({ id: 'a' }), createStation({ id: 'b' })]

beforeEach(() => usePlayerStore.setState({ queue: [] }))

it('lets a shared or restored station move on to the listed ones', () => {
  renderHook(() => useDefaultQueue(listed))
  expect(usePlayerStore.getState().queue).toBe(listed)
})

it('keeps the queue that someone started', () => {
  usePlayerStore.setState({ queue: chosen })
  renderHook(() => useDefaultQueue(listed))
  expect(usePlayerStore.getState().queue).toBe(chosen)
})
