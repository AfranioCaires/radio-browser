import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { getStation } from '@/features/stations/api/get-station'

import { parseStreamTitle } from '../lib/parse-stream-title'
import { readStreamMetadata } from '../server/read-stream-metadata.server'

export const identifySong = createServerFn({ method: 'GET' })
  .validator(z.object({ stationId: z.guid() }))
  .handler(async ({ data }) => {
    const station = await getStation(data.stationId)
    if (!station) return null

    try {
      return parseStreamTitle(await readStreamMetadata(station.streamUrl), station.name)
    } catch {
      return null
    }
  })
