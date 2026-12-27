import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationCard } from '@/features/stations/components/station-card'
import { StationCardSkeleton } from '@/features/stations/components/station-card-skeleton'

import { useRecommendations } from '../hooks/use-recommendations'
import { StationShelf } from './station-shelf'

const SKELETONS = 5

export function Recommendations() {
  const { t } = useTranslation()
  const { stations, isLoading } = useRecommendations()
  if (!isLoading && stations.length === 0) return null

  return (
    <section aria-labelledby='for-you' className='mb-7 md:mb-9'>
      <h2 id='for-you' className='text-xl/7 font-semibold tracking-[-0.02em]'>
        {t('forYou')}
      </h2>
      <p className='mb-3 text-[13px]/[18px] text-muted-foreground'>{t('forYouHint')}</p>
      <StationShelf>
        {isLoading &&
          Array.from({ length: SKELETONS }, (_, index) => (
            <StationCardSkeleton key={index} />
          ))}
        {stations.map((station) => (
          <StationCard key={station.id} station={station} queue={stations} />
        ))}
      </StationShelf>
    </section>
  )
}
