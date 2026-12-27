import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationCard } from '@/features/stations/components/station-card'
import { StationGrid } from '@/features/stations/components/station-grid'

import { useSuggestedStations } from '../hooks/use-suggested-stations'

export function FavoritesEmpty() {
  const { t } = useTranslation()
  const suggestions = useSuggestedStations()

  return (
    <>
      <h2 className='text-xl/7 font-semibold tracking-[-0.02em]'>
        {t('favoritesEmptyTitle')}
      </h2>
      <p className='mt-1 max-w-[34em] text-muted-foreground'>{t('favoritesEmptyBody')}</p>
      {suggestions.length > 0 && (
        <h3 className='mt-7 mb-4 font-medium'>{t('toGetStarted')}</h3>
      )}
      <StationGrid>
        {suggestions.map((station) => (
          <StationCard key={station.id} station={station} queue={suggestions} />
        ))}
      </StationGrid>
    </>
  )
}
