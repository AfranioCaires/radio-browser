import type { Locale } from '@/features/i18n/lib/locales'
import { getRegionName } from '@/features/i18n/lib/region-name'
import type { Translate } from '@/features/i18n/lib/translate'

import { getGenreLabel } from './genre-label'
import type { Station } from './station'

export function getStationLabels(station: Station, t: Translate, locale: Locale) {
  const [tag] = station.tags
  const genre = tag ? getGenreLabel(tag, t) : ''
  const place =
    station.state ||
    (station.countryCode && getRegionName(station.countryCode, locale)) ||
    ''

  return {
    name: station.name || t('unnamedStation'),
    genre,
    place,
    details: [genre, place].filter(Boolean).join(' · ') || t('live'),
  }
}
