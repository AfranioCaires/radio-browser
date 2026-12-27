import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { OfflineNotice } from '@/features/shell/components/offline-notice'
import { PageHeading } from '@/features/shell/components/page-heading'
import { useOnlineStatus } from '@/hooks/use-online-status'

import { useDiscoverQuery } from '../hooks/use-discover-query'
import { getDiscoverTitle } from '../lib/discover-title'
import { DiscoverFilters } from './discover-filters'
import { StationResults } from './station-results'

export function DiscoverView() {
  const { t, locale } = useTranslation()
  const query = useDiscoverQuery()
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
      <PageHeading title={getDiscoverTitle(query, t, locale)}>
        <DiscoverFilters />
      </PageHeading>
      <StationResults query={query} />
    </>
  )
}
