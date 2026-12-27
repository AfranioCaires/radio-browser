import { getLanguageName } from '@/features/i18n/lib/language-name'
import type { Locale } from '@/features/i18n/lib/locales'
import { getRegionName } from '@/features/i18n/lib/region-name'
import type { Translate } from '@/features/i18n/lib/translate'
import type { MessageKey } from '@/features/i18n/messages/pt-br'
import type { StationQuery, StationSort } from '@/features/stations/api/search-stations'

import { getGenreFilterLabel } from './genres'

export const SORT_MESSAGES: Record<StationSort, MessageKey> = {
  popular: 'sortPopular',
  trending: 'sortTrending',
  votes: 'sortVotes',
  name: 'sortName',
  quality: 'sortQuality',
}

const BRAZIL_TITLES: Partial<Record<StationSort, MessageKey>> = {
  popular: 'mostPlayedInBrazil',
  trending: 'trendingInBrazil',
}

export function getDiscoverTitle(
  query: StationQuery,
  t: Translate,
  locale: Locale,
  isNearby = false,
) {
  const { name, country, state, genre, language, sort = 'popular' } = query
  const isNarrowed = Boolean(state || genre || language || isNearby)
  const brazilTitle = BRAZIL_TITLES[sort]
  if (name) return t('resultsFor', { query: name })
  if (country === 'BR' && !isNarrowed && brazilTitle) return t(brazilTitle)

  return [
    (!isNarrowed || sort !== 'popular') && t(SORT_MESSAGES[sort]),
    genre && getGenreFilterLabel(genre, t),
    language && getLanguageName(language, locale),
    isNearby && t('nearYou'),
    state || (country && getRegionName(country, locale)),
  ]
    .filter(Boolean)
    .join(' · ')
}
