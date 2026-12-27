import { beforeEach, expect, it, vi } from 'vitest'

import { useLocationStore } from './location-store'

const getCurrentPosition = vi.fn()

beforeEach(() => {
  getCurrentPosition.mockReset()
  Object.defineProperty(navigator, 'geolocation', {
    value: { getCurrentPosition },
    configurable: true,
  })
  useLocationStore.setState(useLocationStore.getInitialState())
})

it('keeps only an approximate position', () => {
  getCurrentPosition.mockImplementation((onSuccess) =>
    onSuccess({ coords: { latitude: -23.550521, longitude: -46.633309 } }),
  )
  useLocationStore.getState().request()

  expect(useLocationStore.getState()).toMatchObject({
    status: 'idle',
    position: { latitude: -23.55, longitude: -46.63 },
  })
})

it.each([
  [1, 'denied'],
  [3, 'failed'],
])('tells apart the error %i', (code, status) => {
  getCurrentPosition.mockImplementation((_onSuccess, onError) =>
    onError({ code, PERMISSION_DENIED: 1 }),
  )
  useLocationStore.getState().request()

  expect(useLocationStore.getState()).toMatchObject({ status, position: null })
})
