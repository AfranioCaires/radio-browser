import { useSearch } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { OfflineNotice } from '@/features/shell/components/offline-notice'
import { PageHeading } from '@/features/shell/components/page-heading'
import { useOnlineStatus } from '@/hooks/use-online-status'

import { useDiscoverQuery } from '../hooks/use-discover-query'
import { NEARBY } from '../lib/discover-search'
import { getDiscoverTitle } from '../lib/discover-title'
import { DiscoverFilters } from './discover-filters'
import { NearbyNotice } from './nearby-notice'
import { StationResults } from './station-results'
import { SurpriseButton } from './surprise-button'

export function DiscoverView() {
  const { t, locale } = useTranslation()
  const query = useDiscoverQuery()
  const isNearby = useSearch({ from: '/' }).country === NEARBY
  const isOnline = useOnlineStatus()

  if (!isOnline) {
    return (
      <>
        <PageHeading title={t('discover')} />
        <OfflineNotice />
      </>
    )
  }

  return (
    <>
      <PageHeading
        title={getDiscoverTitle(query, t, locale, isNearby)}
        action={<SurpriseButton />}
      >
        <DiscoverFilters />
      </PageHeading>
      {isNearby && !query.near ? <NearbyNotice /> : <StationResults query={query} />}
    </>
  )
}
