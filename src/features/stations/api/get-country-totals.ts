import { z } from 'zod'

import { fetchRadioBrowser } from './radio-browser-client'

const countriesSchema = z.array(
  z.object({ name: z.string(), iso_3166_1: z.string(), stationcount: z.number() }),
)

export async function getCountryTotals(signal?: AbortSignal) {
  const countries = countriesSchema.parse(
    await fetchRadioBrowser('countries', { hidebroken: 'true' }, signal),
  )

  return countries
    .filter((country) => /^[A-Z]{2}$/.test(country.iso_3166_1))
    .map(({ name, iso_3166_1: code, stationcount }) => ({
      code,
      name,
      total: stationcount,
    }))
}
