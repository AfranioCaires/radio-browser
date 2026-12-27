import { createFileRoute, notFound } from '@tanstack/react-router'

import { createTranslate } from '@/features/i18n/lib/translate'
import { SharedStation } from '@/features/sharing/components/shared-station'
import { createShareMeta } from '@/features/sharing/lib/share-meta'
import { getStation } from '@/features/stations/api/get-station'
import { getStationLabels } from '@/features/stations/lib/station-labels'

export const Route = createFileRoute('/r/$stationId')({
  loader: async ({ params }) => {
    const station = await getStation(params.stationId)
    if (!station) throw notFound()

    return station
  },
  head: ({ loaderData: station, match }) => {
    if (!station) return {}

    const { origin, settings } = match.context
    const t = createTranslate(settings.locale)
    const { name, details } = getStationLabels(station, t, settings.locale)

    return {
      meta: createShareMeta({
        title: name,
        description: t('stationDescription', { details }),
        url: `${origin}/r/${station.id}`,
        imageUrl: `${origin}/og/${station.id}`,
      }),
    }
  },
  component: SharedStationPage,
})

function SharedStationPage() {
  return <SharedStation station={Route.useLoaderData()} />
}
