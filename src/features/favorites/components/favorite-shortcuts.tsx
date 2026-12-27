import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useFavoritesStore } from '../stores/favorites-store'
import { FavoriteShortcut } from './favorite-shortcut'

export function FavoriteShortcuts() {
  const { t } = useTranslation()
  const { favorites, isReady } = useFavoritesStore()

  return (
    <>
      <h2 className='px-2.5 pt-5 pb-1.5 text-[13px]/[18px] text-muted-foreground'>
        {t('yourFavorites')}
      </h2>
      {isReady && favorites.length === 0 && (
        <p className='px-2.5 text-[13px]/[18px] text-muted-foreground'>
          {t('noFavoritesYet')}
        </p>
      )}
      {favorites.map((station) => (
        <FavoriteShortcut key={station.id} station={station} queue={favorites} />
      ))}
    </>
  )
}
