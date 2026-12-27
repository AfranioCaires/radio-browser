import { z } from 'zod'

import { stationSchema } from '@/features/stations/lib/station'

export const songSchema = z.object({ title: z.string(), artist: z.string() })

export type Song = z.infer<typeof songSchema>

export const savedSongSchema = songSchema.extend({
  // Songs saved before the list had dates count from the day they are first read.
  foundAt: z.number().catch(() => Date.now()),
  station: stationSchema.optional().catch(undefined),
  /** Empty when the search found none, so that it is not repeated. */
  coverUrl: z.string().optional().catch(undefined),
  appleMusicUrl: z.string().optional().catch(undefined),
})

export type SavedSong = z.infer<typeof savedSongSchema>

export function isSameSong(song: Song, other: Song | null) {
  return song.title === other?.title && song.artist === other.artist
}
