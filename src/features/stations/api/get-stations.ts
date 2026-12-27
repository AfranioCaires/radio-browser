import { z } from 'zod'

import { parseStation } from '../lib/parse-station'
import { fetchRadioBrowser } from './radio-browser-client'

export async function getStations(ids: string[], signal?: AbortSignal) {
  const response = await fetchRadioBrowser(
    'stations/byuuid',
    { uuids: ids.join(',') },
    signal,
  )
  const stations = z.array(z.unknown()).parse(response).map(parseStation)

  return ids.flatMap((id) => stations.find((station) => station.id === id) ?? [])
}
