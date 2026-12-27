import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useDefaultQueue } from '@/features/player/hooks/use-default-queue'
import type { StationQuery } from '@/features/stations/api/search-stations'
import { StationCard } from '@/features/stations/components/station-card'
import { StationCardSkeleton } from '@/features/stations/components/station-card-skeleton'
import { StationGrid } from '@/features/stations/components/station-grid'

import { useInfiniteScroll } from '../hooks/use-infinite-scroll'
import { useStationSearch } from '../hooks/use-station-search'
import { ResultsStatus } from './results-status'

const INITIAL_SKELETONS = 14
const NEXT_PAGE_SKELETONS = 5

export function StationResults({ query }: { query: StationQuery }) {
  const { t } = useTranslation()
  const search = useStationSearch(query)
  const { stations, hasNextPage, isFetching, isError } = search
  useDefaultQueue(stations)
  const sentinelRef = useInfiniteScroll(
    search.fetchNextPage,
    hasNextPage && !isFetching && !isError,
  )
  const skeletons = search.isPending ? INITIAL_SKELETONS : NEXT_PAGE_SKELETONS
  const isLoadingMore = search.isPending || search.isFetchingNextPage

  return (
    <>
      <StationGrid isStale={search.isPlaceholderData}>
        {stations.map((station, index) => (
          <StationCard
            key={station.id}
            station={station}
            queue={stations}
            distanceKm={station.distanceKm}
            featured={index === 0 && !query.name}
          />
        ))}
        {isLoadingMore &&
          Array.from({ length: skeletons }, (_, index) => (
            <StationCardSkeleton
              key={index}
              featured={search.isPending && index === 0 && !query.name}
            />
          ))}
      </StationGrid>
      <div ref={sentinelRef} />
      <ResultsStatus
        isLoading={isFetching}
        hasFailed={isError}
        hasMore={hasNextPage}
        total={stations.length}
        emptyMessage={t(query.near ? 'noStationsNearby' : 'noStationsFound')}
        onRetry={() => (stations.length > 0 ? search.fetchNextPage() : search.refetch())}
      />
    </>
  )
}
