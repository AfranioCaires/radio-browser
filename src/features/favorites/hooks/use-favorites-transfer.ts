import { useRef } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { toast } from '@/lib/toast'

import { downloadFavorites, readFavoritesFile } from '../lib/favorites-file'
import { useFavoritesStore } from '../stores/favorites-store'

export function useFavoritesTransfer() {
  const { t } = useTranslation()
  const fileInputRef = useRef<HTMLInputElement>(null)

  return {
    fileInputRef,
    chooseFile: () => fileInputRef.current?.click(),
    exportFavorites: () => {
      const { favorites } = useFavoritesStore.getState()
      if (favorites.length === 0) return toast(t('nothingToExport'))

      downloadFavorites(favorites)
    },
    importFavorites: async (file: File | undefined) => {
      if (!file) return

      try {
        useFavoritesStore.getState().merge(await readFavoritesFile(file))
        toast(t('favoritesImported'))
      } catch {
        toast(t('importFailed'))
      }
    },
  }
}
