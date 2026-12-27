import { z } from 'zod'

import { parseStation } from '../lib/parse-station'
import { fetchRadioBrowser } from './radio-browser-client'

export async function getStation(id: string, signal?: AbortSignal) {
  if (!z.guid().safeParse(id).success) return null

  const stations = await fetchRadioBrowser(`stations/byuuid/${id}`, {}, signal)
  const [station] = z.array(z.unknown()).parse(stations)
  return station ? parseStation(station) : null
}
