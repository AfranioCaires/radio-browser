import { z } from 'zod'

import { parseStation } from '@/features/stations/lib/parse-station'
import { stationSchema, type Station } from '@/features/stations/lib/station'
import { readStorage, writeStorage } from '@/lib/storage'

const STORAGE_KEY = 'radio-browser:favorites'
const LEGACY_STORAGE_KEY = '@radio-app:favorites'

export const favoriteSchema = stationSchema.extend({
  original: stationSchema
    .pick({ name: true, streamUrl: true, homepage: true })
    .optional(),
})

export type Favorite = z.infer<typeof favoriteSchema>

export const favoritesSchema = z.array(favoriteSchema)

function readLegacyFavorites(): Station[] {
  return readStorage(
    LEGACY_STORAGE_KEY,
    (value) => z.array(z.unknown()).parse(value).map(parseStation),
    [],
  )
}

export function readFavorites(): Favorite[] {
  return (
    readStorage<Favorite[] | null>(
      STORAGE_KEY,
      (value) => favoritesSchema.parse(value),
      null,
    ) ?? readLegacyFavorites()
  )
}

export function writeFavorites(favorites: Favorite[]) {
  writeStorage(STORAGE_KEY, favorites)
}
