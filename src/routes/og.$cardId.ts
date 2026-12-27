import { createFileRoute } from '@tanstack/react-router'

import { renderStationCard } from '@/features/sharing/server/render-share-card.server'
import { getStation } from '@/features/stations/api/get-station'

export const Route = createFileRoute('/og/$cardId')({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const station = await getStation(params.cardId)
        if (!station) return new Response(null, { status: 404 })

        return new Response(new Uint8Array(await renderStationCard(station)), {
          headers: {
            'Content-Type': 'image/png',
            'Cache-Control':
              'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
          },
        })
      },
    },
  },
})
