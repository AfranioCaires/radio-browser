import { getMainGenre } from './genre-tags'
import type { Station } from './station'

const MAX_GENRES = 3

/** Ties go to the genre that comes first in the list. */
export function getFavoriteGenres(stations: Station[]) {
  const counts = new Map<string, number>()
  for (const { tags } of stations) {
    const genre = getMainGenre(tags)
    if (genre) counts.set(genre, (counts.get(genre) ?? 0) + 1)
  }

  return [...counts]
    .toSorted(([, a], [, b]) => b - a)
    .slice(0, MAX_GENRES)
    .map(([genre]) => genre)
}
