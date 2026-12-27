import { z } from 'zod'

import type { Coordinates } from '../lib/coordinates'
import { getGenreTags } from '../lib/genre-tags'
import { parseStation } from '../lib/parse-station'
import { LANGUAGE_TERMS, type StationLanguage } from '../lib/station-language'
import { QUALITY_RANGES, type StationQuality } from '../lib/station-quality'
import { fetchRadioBrowser } from './radio-browser-client'

export const STATION_SORTS = ['popular', 'trending', 'votes', 'name', 'quality'] as const

export type StationSort = (typeof STATION_SORTS)[number]

export interface StationQuery {
  name?: string
  country?: string
  near?: Coordinates
  state?: string
  genre?: string
  language?: StationLanguage
  quality?: StationQuality
  sort?: StationSort
}

interface Page {
  offset: number
  limit: number
}

const rankedStationsSchema = z.array(
  z.looseObject({
    name: z.string().catch(''),
    clickcount: z.number().catch(0),
    clicktrend: z.number().catch(0),
    votes: z.number().catch(0),
    bitrate: z.number().catch(0),
  }),
)

type RankedStation = z.infer<typeof rankedStationsSchema>[number]

const API_ORDER = {
  popular: 'clickcount',
  trending: 'clicktrend',
  votes: 'votes',
  name: 'name',
  quality: 'bitrate',
} as const satisfies Record<StationSort, keyof RankedStation>

function compareStations(sort: StationSort) {
  if (sort === 'name') {
    return (a: RankedStation, b: RankedStation) => a.name.localeCompare(b.name)
  }

  const field = API_ORDER[sort]
  return (a: RankedStation, b: RankedStation) => b[field] - a[field]
}

// Few stations say where they are, so outside the big cities the closest ones can be far.
const NEARBY_DISTANCES_M = [100_000, 300_000]

function createParams(query: StationQuery, { offset, limit }: Page) {
  const { name, country, state, language, quality, sort = 'popular' } = query
  const params: Record<string, string> = {
    limit: String(limit),
    offset: String(offset),
    order: API_ORDER[sort],
    reverse: String(sort !== 'name'),
    hidebroken: 'true',
    // Browsers block insecure audio on a secure page, so those stations could never play.
    is_https: 'true',
  }
  if (name) params.name = name
  if (country) params.countrycode = country
  if (state) Object.assign(params, { state, stateExact: 'true' })
  if (language) params.language = LANGUAGE_TERMS[language]
  if (quality) {
    const { min, max } = QUALITY_RANGES[quality]
    params.bitrateMin = String(min)
    if (max) params.bitrateMax = String(max)
  }

  return params
}

async function searchWith(
  query: StationQuery,
  params: Record<string, string>,
  signal?: AbortSignal,
) {
  const search = async (filter: Record<string, string>) =>
    rankedStationsSchema.parse(
      await fetchRadioBrowser('stations/search', { ...params, ...filter }, signal),
    )
  if (!query.genre) return (await search({})).map(parseStation)

  // The API only finds stations that have all the tags, so each spelling is its own search.
  const results = await Promise.all(
    getGenreTags(query.genre).map((tag) => search({ tag, tagExact: 'true' })),
  )

  return results
    .flat()
    .toSorted(compareStations(query.sort ?? 'popular'))
    .map(parseStation)
}

export async function searchStations(
  query: StationQuery,
  page: Page,
  signal?: AbortSignal,
) {
  const params = createParams(query, page)
  if (!query.near) return searchWith(query, params, signal)

  const place = {
    geo_lat: String(query.near.latitude),
    geo_long: String(query.near.longitude),
  }
  for (const distance of NEARBY_DISTANCES_M) {
    const area = { ...params, ...place, geo_distance: String(distance) }
    const stations = await searchWith(query, area, signal)
    if (stations.length > 0) return stations
  }

  return []
}
