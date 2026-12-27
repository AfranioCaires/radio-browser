import type { Station } from '../lib/station'
import { searchStations } from './search-stations'

const CANDIDATES = { offset: 0, limit: 20 }

export async function findSimilarStation(station: Station, excludedIds: string[]) {
  const country = station.countryCode
  const [genre] = station.tags
  const queries = [{ country, genre }, { genre }, { country }]

  for (const query of queries) {
    const candidates = await searchStations(query, CANDIDATES)
    const match = candidates.find(
      ({ id }) => id !== station.id && !excludedIds.includes(id),
    )
    if (match) return match
  }

  return null
}
