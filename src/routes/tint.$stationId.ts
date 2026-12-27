import { createFileRoute } from '@tanstack/react-router'

import { getStation } from '@/features/stations/api/get-station'
import { loadStationTint } from '@/features/stations/server/load-station-tint.server'

export const Route = createFileRoute('/tint/$stationId')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const station = await getStation(params.stationId)
        const tint = station?.iconUrl ? await loadStationTint(station.iconUrl) : null

        return Response.json(tint, {
          headers: {
            'Cache-Control':
              'public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800',
          },
        })
      },
    },
  },
})
