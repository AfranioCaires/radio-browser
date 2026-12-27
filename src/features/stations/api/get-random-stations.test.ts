import { beforeEach, expect, it, vi } from 'vitest'

import { getRandomStations } from './get-random-stations'
import { fetchRadioBrowser } from './radio-browser-client'

vi.mock('./radio-browser-client')

const createStation = (stationuuid: string, clickcount: number) => ({
  stationuuid,
  clickcount,
  favicon: 'https://radio.example/icon.png',
})

beforeEach(() => vi.mocked(fetchRadioBrowser).mockReset())

it('leaves out the stations nobody opens', async () => {
  vi.mocked(fetchRadioBrowser).mockResolvedValue([
    createStation('abandoned', 0),
    ...['a', 'b', 'c', 'd', 'e'].map((id) => createStation(id, 10)),
  ])

  const ids = (await getRandomStations()).map(({ id }) => id)
  expect(ids.toSorted()).toEqual(['a', 'b', 'c', 'd', 'e'])
})

it('takes what there is in a small genre, in all its spellings', async () => {
  vi.mocked(fetchRadioBrowser).mockImplementation(async (_path, params) => [
    createStation(params?.tag ?? '', 0),
  ])

  const ids = (await getRandomStations('forro')).map(({ id }) => id)
  expect(ids.toSorted()).toEqual(['forro', 'forró'])
})
