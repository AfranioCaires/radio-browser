import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, expect, it } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { streamConnection, usePlayerStore } from '../stores/player-store'
import { usePlayerPreferences } from './use-player-preferences'

const LAST_STATION_KEY = 'radio-browser:last-station'

beforeEach(() => usePlayerStore.setState({ station: null }))

it('brings back the last station without playing it', () => {
  const station = createStation()
  localStorage.setItem(LAST_STATION_KEY, JSON.stringify(station))
  renderHook(usePlayerPreferences, { wrapper: TestProviders })

  expect(usePlayerStore.getState()).toMatchObject({ station, status: 'paused' })
})

it('remembers the station that is playing', () => {
  renderHook(usePlayerPreferences, { wrapper: TestProviders })
  act(() => usePlayerStore.setState({ station: createStation({ id: 'new' }) }))

  expect(localStorage.getItem(LAST_STATION_KEY)).toContain('"id":"new"')
})

it('forgets the station and applies the sound settings when they are off', () => {
  localStorage.setItem(LAST_STATION_KEY, JSON.stringify(createStation()))
  renderHook(usePlayerPreferences, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <TestProviders
        settings={{ rememberStation: false, fadeSound: false, reconnect: false }}
      >
        {children}
      </TestProviders>
    ),
  })

  expect(usePlayerStore.getState().station).toBeNull()
  expect(localStorage.getItem(LAST_STATION_KEY)).toBe('null')
  expect(streamConnection.preferences).toEqual({ fadeSound: false, reconnect: false })
})
