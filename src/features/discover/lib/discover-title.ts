import type { Locale } from '@/features/i18n/lib/locales'
import { getRegionName } from '@/features/i18n/lib/region-name'
import type { Translate } from '@/features/i18n/lib/translate'
import type { MessageKey } from '@/features/i18n/messages/pt-br'
import type { StationQuery, StationSort } from '@/features/stations/api/search-stations'
import { getGenreLabel } from '@/features/stations/lib/genre-label'

export const SORT_MESSAGES: Record<StationSort, MessageKey> = {
  popular: 'sortPopular',
  votes: 'sortVotes',
  name: 'sortName',
  quality: 'sortQuality',
}

export function getDiscoverTitle(query: StationQuery, t: Translate, locale: Locale) {
  const { name, country, genre, sort = 'popular' } = query
  if (name) return t('resultsFor', { query: name })
  if (country === 'BR' && !genre && sort === 'popular') return t('mostPlayedInBrazil')

  return [
    t(SORT_MESSAGES[sort]),
    genre && getGenreLabel(genre, t),
    country && getRegionName(country, locale),
  ]
    .filter(Boolean)
    .join(' · ')
}
