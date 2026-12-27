import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { PageHeading } from '@/features/shell/components/page-heading'
import { StationCard } from '@/features/stations/components/station-card'
import { StationGrid } from '@/features/stations/components/station-grid'

import { useFavoritesStore } from '../stores/favorites-store'
import { EditFavoriteButton } from './edit-favorite-button'
import { FavoritesEmpty } from './favorites-empty'

export function FavoritesView() {
  const { t } = useTranslation()
  const { favorites, isReady } = useFavoritesStore()

  return (
    <>
      <PageHeading title={t('favorites')} />
      {isReady && favorites.length === 0 && <FavoritesEmpty />}
      <StationGrid>
        {favorites.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            queue={favorites}
            action={<EditFavoriteButton station={station} />}
          />
        ))}
      </StationGrid>
    </>
  )
}
