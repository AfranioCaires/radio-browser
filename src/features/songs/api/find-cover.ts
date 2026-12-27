import { z } from 'zod'

import { sharesWords } from '../lib/shares-words'
import type { Song } from '../lib/song'

const SEARCH_URL = 'https://itunes.apple.com/search'
// The store with the most songs, for when the listener's own does not have it.
const LARGEST_STORE = 'US'
const TIMEOUT_MS = 3_000
const RESULTS = '5'

const resultsSchema = z.object({
  results: z.array(
    z.object({
      trackName: z.string(),
      artistName: z.string(),
      artworkUrl100: z.url(),
      trackViewUrl: z.url(),
    }),
  ),
})

async function searchStore(
  { title, artist }: Song,
  country: string,
  signal: AbortSignal,
) {
  const params = new URLSearchParams({
    term: `${artist} ${title}`,
    entity: 'song',
    limit: RESULTS,
    country,
  })
  const response = await fetch(`${SEARCH_URL}?${params}`, { signal })
  if (!response.ok) throw new Error(`Cover search answered ${response.status}`)

  const { results } = resultsSchema.parse(await response.json())
  const match = results.find(
    ({ trackName, artistName }) =>
      sharesWords(title, trackName) && sharesWords(artist, artistName),
  )
  if (!match) return null

  return {
    coverUrl: match.artworkUrl100.replace('100x100', '400x400'),
    appleMusicUrl: match.trackViewUrl,
  }
}

export async function findCover(song: Song, homeCountry: string) {
  const signal = AbortSignal.timeout(TIMEOUT_MS)
  for (const country of new Set([homeCountry || LARGEST_STORE, LARGEST_STORE])) {
    const cover = await searchStore(song, country, signal)
    if (cover) return cover
  }

  return null
}
