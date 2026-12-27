import { z } from 'zod'

import { fetchRadioBrowser } from './radio-browser-client'

const statesSchema = z.array(z.object({ name: z.string(), stationcount: z.number() }))

export async function getStateTotals(countryName: string, signal?: AbortSignal) {
  const states = statesSchema.parse(
    await fetchRadioBrowser(
      `states/${encodeURIComponent(countryName)}/`,
      { hidebroken: 'true' },
      signal,
    ),
  )

  return states
    .map(({ name, stationcount }) => ({ name, total: stationcount }))
    .toSorted((a, b) => b.total - a.total)
}
