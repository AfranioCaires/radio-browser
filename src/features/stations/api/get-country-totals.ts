import { z } from 'zod'

import { fetchRadioBrowser } from './radio-browser-client'

const countriesSchema = z.array(z.object({ name: z.string(), stationcount: z.number() }))

export async function getCountryTotals(signal?: AbortSignal) {
  const countries = countriesSchema.parse(
    await fetchRadioBrowser('countrycodes', { hidebroken: 'true' }, signal),
  )

  return countries
    .filter(({ name }) => /^[A-Z]{2}$/.test(name))
    .map(({ name, stationcount }) => ({ code: name, total: stationcount }))
}
