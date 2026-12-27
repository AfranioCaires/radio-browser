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
