import { getFavoriteGenres } from '../lib/get-favorite-genres'
import { groupVersions } from '../lib/group-versions'
import type { Station } from '../lib/station'
import { searchStations } from './search-stations'

const CANDIDATES = { offset: 0, limit: 20 }
const MAX_STATIONS = 10
const MIN_STATIONS = 5

interface Taste {
  heard: Station[]
  known: Station[]
  country: string
}

function takeTurns(lists: Station[][]) {
  const longest = Math.max(0, ...lists.map(({ length }) => length))

  return Array.from({ length: longest }, (_, index) =>
    lists.flatMap((list) => list[index] ?? []),
  ).flat()
}

export async function getRecommendedStations(
  { heard, known, country }: Taste,
  signal?: AbortSignal,
) {
  const genres = getFavoriteGenres(heard)
  const knownIds = new Set(known.map(({ id }) => id))
  const search = async (place: string) =>
    takeTurns(
      await Promise.all(
        genres.map((genre) =>
          searchStations({ genre, country: place }, CANDIDATES, signal),
        ),
      ),
    )
  // The known stations go first so another version of them is not taken for a new station.
  const getNew = (stations: Station[]) =>
    groupVersions([
      ...new Map(
        [...known, ...stations].map((station) => [station.id, station]),
      ).values(),
    ]).filter(({ id }) => !knownIds.has(id))

  const local = await search(country)
  const isEnough = !country || getNew(local).length >= MIN_STATIONS
  const stations = isEnough ? local : [...local, ...(await search(''))]

  return getNew(stations).slice(0, MAX_STATIONS)
}
