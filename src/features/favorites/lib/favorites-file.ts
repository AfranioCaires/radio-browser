import { favoritesSchema, type Favorite } from './favorites-storage'

export function downloadFavorites(favorites: Favorite[]) {
  const file = new Blob([JSON.stringify(favorites, null, 2)], {
    type: 'application/json',
  })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'radio-browser-favorites.json'
  link.click()
  URL.revokeObjectURL(link.href)
}

export async function readFavoritesFile(file: File) {
  return favoritesSchema.parse(JSON.parse(await file.text()))
}
