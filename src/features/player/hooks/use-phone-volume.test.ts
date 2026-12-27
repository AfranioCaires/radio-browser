import { renderHook } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { usePlayerStore } from '../stores/player-store'
import { usePhoneVolume } from './use-phone-volume'

it.each([
  [true, 1],
  [false, 0.8],
])('leaves the volume to the buttons only on a phone: %s', (matches, volume) => {
  usePlayerStore.setState({ volume: 0.8, isMuted: false })
  vi.stubGlobal('matchMedia', () => ({
    matches,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
  renderHook(usePhoneVolume)

  expect(usePlayerStore.getState().volume).toBe(volume)
})
