import { expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'

import { findSimilarStation } from './find-similar-station'
import { searchStations } from './search-stations'

vi.mock('./search-stations')

it('widens the search until it finds a station that has not failed', async () => {
  const station = createStation()
  const match = createStation({ id: 'match' })
  vi.mocked(searchStations)
    .mockResolvedValueOnce([station, createStation({ id: 'failed' })])
    .mockResolvedValueOnce([match])

  expect(await findSimilarStation(station, ['failed'])).toBe(match)
  expect(searchStations).toHaveBeenLastCalledWith({ genre: 'jazz' }, expect.anything())
})
