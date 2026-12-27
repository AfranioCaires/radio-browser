import { z } from 'zod'

import type { Station } from './station'

const text = z
  .string()
  .nullish()
  .transform((value) => value?.replace(/\s+/g, ' ').trim() ?? '')

export const apiStationSchema = z.object({
  stationuuid: z.string(),
  name: text,
  url: text,
  url_resolved: text,
  homepage: text,
  favicon: text,
  tags: text,
  countrycode: text,
  state: text,
  bitrate: z.number().nullish(),
  geo_distance: z.number().nullish(),
})

export type ApiStation = z.input<typeof apiStationSchema>

export function parseStation(input: unknown): Station {
  const station = apiStationSchema.parse(input)

  return {
    id: station.stationuuid,
    name: station.name,
    streamUrl: station.url_resolved || station.url,
    homepage: station.homepage,
    iconUrl: /^https?:/.test(station.favicon) ? station.favicon : '',
    tags: station.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean),
    countryCode: station.countrycode.toUpperCase(),
    state: station.state,
    bitrate: station.bitrate ?? 0,
    ...(typeof station.geo_distance === 'number' && {
      distanceKm: station.geo_distance / 1000,
    }),
  }
}
