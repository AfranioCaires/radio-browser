import { expect, it, vi } from 'vitest'

import { getStations } from './get-stations'
import { fetchRadioBrowser } from './radio-browser-client'

vi.mock('./radio-browser-client')

it('keeps the requested order and skips stations that no longer exist', async () => {
  vi.mocked(fetchRadioBrowser).mockResolvedValue([
    { stationuuid: 'b', name: 'B' },
    { stationuuid: 'a', name: 'A' },
  ])

  const stations = await getStations(['a', 'gone', 'b'])

  expect(stations.map(({ id }) => id)).toEqual(['a', 'b'])
})
