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
import { Recommendations } from './recommendations'
import { StationResults } from './station-results'
import { SurpriseButton } from './surprise-button'

export function DiscoverView() {
  const { t, locale } = useTranslation()
  const query = useDiscoverQuery()
  const search = useSearch({ from: '/' })
  const isNearby = search.country === NEARBY
  const isHome = Object.values(search).every((value) => !value)
  const isOnline = useOnlineStatus()

  if (!isOnline) {
    return (
      <>
        <PageHeading title={t('discover')} />
        <OfflineNotice />
      </>
    )
  }

  const title = getDiscoverTitle(query, t, locale, isNearby)

  return (
    <>
      <PageHeading title={isHome ? t('discover') : title} action={<SurpriseButton />}>
        <DiscoverFilters />
      </PageHeading>
      {isHome && (
        <>
          <Recommendations />
          <h2 className='mb-3 text-xl/7 font-semibold tracking-[-0.02em]'>{title}</h2>
        </>
      )}
      {isNearby && !query.near ? <NearbyNotice /> : <StationResults query={query} />}
    </>
  )
}
