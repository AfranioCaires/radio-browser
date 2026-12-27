import { z } from 'zod'

import { getGenreTags } from '../lib/genre-tags'
import { parseStation } from '../lib/parse-station'
import { fetchRadioBrowser } from './radio-browser-client'

const SAMPLE_SIZE = 120
const MIN_GOOD_STATIONS = 5
// Stations nobody opens are often tests or abandoned.
const MIN_CLICKS = 5

const sampleSchema = z.array(
  z.looseObject({
    favicon: z.string().nullish(),
    clickcount: z.number().catch(0),
  }),
)

export async function getRandomStations(genre?: string) {
  const tags = genre
    ? getGenreTags(genre).map((tag) => ({ tag, tagExact: 'true' }))
    : [{}]
  const samples = await Promise.all(
    tags.map(async (tag) =>
      sampleSchema.parse(
        await fetchRadioBrowser('stations/search', {
          order: 'random',
          limit: String(SAMPLE_SIZE),
          hidebroken: 'true',
          is_https: 'true',
          ...tag,
        }),
      ),
    ),
  )
  const stations = samples
    .flat()
    .map((station) => ({ station, position: Math.random() }))
    .toSorted((a, b) => a.position - b.position)
    .map(({ station }) => station)
  const good = stations.filter(
    ({ favicon, clickcount }) => favicon && clickcount >= MIN_CLICKS,
  )

  return (good.length < MIN_GOOD_STATIONS ? stations : good).map(parseStation)
}
