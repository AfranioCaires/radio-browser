import type { Station } from '@/features/stations/lib/station'

import { useFavoritesStore } from '../stores/favorites-store'

export function useFavorite(station: Station) {
  const isFavorite = useFavoritesStore((state) =>
    state.favorites.some(({ id }) => id === station.id),
  )
  const toggle = useFavoritesStore((state) => state.toggle)

  return { isFavorite, toggleFavorite: () => toggle(station) }
}
