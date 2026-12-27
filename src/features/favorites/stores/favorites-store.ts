import { create } from 'zustand'

import type { Station } from '@/features/stations/lib/station'

import { readFavorites, writeFavorites, type Favorite } from '../lib/favorites-storage'

type EditableFields = Pick<Station, 'name' | 'streamUrl' | 'homepage'>

interface FavoritesState {
  favorites: Favorite[]
  isReady: boolean
  load: () => void
  toggle: (station: Station) => void
  edit: (id: string, fields: EditableFields) => void
  restore: (id: string) => void
  merge: (favorites: Favorite[]) => void
}

export const useFavoritesStore = create<FavoritesState>()((set, get) => {
  const save = (favorites: Favorite[]) => {
    writeFavorites(favorites)
    set({ favorites })
  }

  const replace = (id: string, change: (favorite: Favorite) => Favorite) =>
    save(get().favorites.map((item) => (item.id === id ? change(item) : item)))

  return {
    favorites: [],
    isReady: false,
    load: () => set({ favorites: readFavorites(), isReady: true }),
    toggle: (station) => {
      const others = get().favorites.filter(({ id }) => id !== station.id)
      const isFavorite = others.length < get().favorites.length
      save(isFavorite ? others : [...others, station])
    },
    edit: (id, fields) =>
      replace(id, (favorite) => ({
        ...favorite,
        ...fields,
        original: favorite.original ?? {
          name: favorite.name,
          streamUrl: favorite.streamUrl,
          homepage: favorite.homepage,
        },
      })),
    restore: (id) =>
      replace(id, ({ original, ...favorite }) => ({ ...favorite, ...original })),
    merge: (incoming) => {
      const known = new Set(get().favorites.map(({ id }) => id))
      save([...get().favorites, ...incoming.filter(({ id }) => !known.has(id))])
    },
  }
})
