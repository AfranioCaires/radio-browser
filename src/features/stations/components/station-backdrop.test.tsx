import { render } from '@testing-library/react'
import { expect, it } from 'vitest'

import { createStation } from '@/test/create-station'
import { TestProviders } from '@/test/test-providers'

import { StationBackdrop } from './station-backdrop'

it.each([true, false])('follows the station colour setting: %s', (stationColor) => {
  const { container } = render(
    <TestProviders settings={{ stationColor }}>
      <StationBackdrop station={createStation()} />
    </TestProviders>,
  )

  expect(container.childElementCount).toBe(stationColor ? 1 : 0)
})
