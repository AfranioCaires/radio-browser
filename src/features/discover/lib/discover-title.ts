import { getLanguageName } from '@/features/i18n/lib/language-name'
import type { Locale } from '@/features/i18n/lib/locales'
import { getRegionName } from '@/features/i18n/lib/region-name'
import type { Translate } from '@/features/i18n/lib/translate'
import type { MessageKey } from '@/features/i18n/messages/pt-br'
import type { StationQuery, StationSort } from '@/features/stations/api/search-stations'

import { getGenreFilterLabel } from './genres'

export const SORT_MESSAGES: Record<StationSort, MessageKey> = {
  popular: 'sortPopular',
  votes: 'sortVotes',
  name: 'sortName',
  quality: 'sortQuality',
}

export function getDiscoverTitle(query: StationQuery, t: Translate, locale: Locale) {
  const { name, country, state, genre, language, sort = 'popular' } = query
  const isNarrowed = Boolean(state || genre || language)
  if (name) return t('resultsFor', { query: name })
  if (country === 'BR' && !isNarrowed && sort === 'popular')
    return t('mostPlayedInBrazil')

  return [
    (!isNarrowed || sort !== 'popular') && t(SORT_MESSAGES[sort]),
    genre && getGenreFilterLabel(genre, t),
    language && getLanguageName(language, locale),
    state || (country && getRegionName(country, locale)),
  ]
    .filter(Boolean)
    .join(' · ')
}
