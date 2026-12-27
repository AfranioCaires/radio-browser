import { beforeEach, expect, it, vi } from 'vitest'

import { createStation } from '@/test/create-station'

import { getRecommendedStations } from './get-recommended-stations'
import { searchStations } from './search-stations'

vi.mock('./search-stations')

const create = (id: string, tag = 'jazz') =>
  createStation({ id, name: id, tags: [tag], homepage: '' })
const createMany = (tag: string, total: number) =>
  Array.from({ length: total }, (_, index) => create(`${tag}${index}`, tag))
const getIds = (stations: { id: string }[]) => stations.map(({ id }) => id)

beforeEach(() => {
  vi.mocked(searchStations).mockReset()
})

it('takes turns between the genres and leaves known stations out', async () => {
  const heard = [create('jazz0'), create('b', 'pop')]
  vi.mocked(searchStations).mockImplementation(async ({ genre = '' }) =>
    createMany(genre, 4),
  )
  const stations = await getRecommendedStations({ heard, known: heard, country: 'BR' })

  expect(getIds(stations)).toEqual([
    'pop0',
    'jazz1',
    'pop1',
    'jazz2',
    'pop2',
    'jazz3',
    'pop3',
  ])
  expect(searchStations).toHaveBeenCalledTimes(2)
})

it('looks in the whole world when the country has few stations', async () => {
  const heard = [create('heard')]
  vi.mocked(searchStations).mockImplementation(async ({ country }) =>
    country ? [create('local')] : [create('local'), create('abroad')],
  )
  const stations = await getRecommendedStations({ heard, known: heard, country: 'BR' })

  expect(getIds(stations)).toEqual(['local', 'abroad'])
})

it('does not suggest another version of a known station', async () => {
  const known = [createStation({ id: 'known', name: 'Aurora 128k' })]
  vi.mocked(searchStations).mockResolvedValue([
    createStation({ id: 'copy', name: 'Aurora 64k' }),
  ])

  expect(await getRecommendedStations({ heard: known, known, country: '' })).toEqual([])
})
