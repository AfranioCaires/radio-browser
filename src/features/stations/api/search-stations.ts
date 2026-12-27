import { z } from 'zod'

import { parseStation } from '../lib/parse-station'
import { fetchRadioBrowser } from './radio-browser-client'

export const STATION_SORTS = ['popular', 'votes', 'name', 'quality'] as const

export type StationSort = (typeof STATION_SORTS)[number]

export interface StationQuery {
  name?: string
  country?: string
  genre?: string
  sort?: StationSort
}

const API_ORDER: Record<StationSort, string> = {
  popular: 'clickcount',
  votes: 'votes',
  name: 'name',
  quality: 'bitrate',
}

interface Page {
  offset: number
  limit: number
}

export async function searchStations(
  { name, country, genre, sort = 'popular' }: StationQuery,
  { offset, limit }: Page,
  signal?: AbortSignal,
) {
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
  if (genre) params.tag = genre

  const stations = await fetchRadioBrowser('stations/search', params, signal)
  return z.array(z.unknown()).parse(stations).map(parseStation)
}
