import { beforeEach, expect, it, vi } from 'vitest'

import { fetchRadioBrowser } from './radio-browser-client'
import { searchStations } from './search-stations'

vi.mock('./radio-browser-client')

const PAGE = { offset: 0, limit: 30 }

beforeEach(() => vi.mocked(fetchRadioBrowser).mockReset().mockResolvedValue([]))

it('translates the filters to the catalogue', async () => {
  await searchStations(
    { country: 'BR', state: 'Bahia', language: 'pt', quality: 'normal' },
    PAGE,
  )

  expect(fetchRadioBrowser).toHaveBeenCalledExactlyOnceWith(
    'stations/search',
    expect.objectContaining({
      countrycode: 'BR',
      state: 'Bahia',
      stateExact: 'true',
      language: 'portug',
      bitrateMin: '65',
      bitrateMax: '191',
    }),
    undefined,
  )
})

it('puts the spellings of a genre in one list, in order', async () => {
  vi.mocked(fetchRadioBrowser).mockImplementation(async (_path, params) => {
    const isForro = params?.tag === 'forro'
    return [{ stationuuid: params?.tag, name: 'x', clickcount: isForro ? 9 : 1 }]
  })

  const stations = await searchStations({ genre: 'forro' }, PAGE)

  expect(stations.map(({ id }) => id)).toEqual(['forro', 'forró'])
  expect(vi.mocked(fetchRadioBrowser).mock.calls[0]?.[1]).toMatchObject({
    tagExact: 'true',
  })
})

it('looks farther when there is nothing nearby', async () => {
  vi.mocked(fetchRadioBrowser).mockImplementation(async (_path, params) =>
    params?.geo_distance === '300000'
      ? [{ stationuuid: 'a', geo_distance: 212_400 }]
      : [],
  )

  const stations = await searchStations(
    { near: { latitude: -16.73, longitude: -43.86 }, sort: 'trending' },
    PAGE,
  )

  expect(stations).toMatchObject([{ id: 'a', distanceKm: 212.4 }])
  expect(vi.mocked(fetchRadioBrowser).mock.calls[0]?.[1]).toMatchObject({
    geo_lat: '-16.73',
    geo_long: '-43.86',
    geo_distance: '100000',
    order: 'clicktrend',
  })
})
