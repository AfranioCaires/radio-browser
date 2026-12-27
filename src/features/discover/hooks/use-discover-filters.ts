import { useSearch } from '@tanstack/react-router'
import { Navigation } from 'lucide-react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { STATION_SORTS } from '@/features/stations/api/search-stations'

import { ANY_OPTION, getChoice } from '../lib/any-option'
import { getDefaultCountry } from '../lib/default-country'
import { ANY_COUNTRY, NEARBY } from '../lib/discover-search'
import { SORT_MESSAGES } from '../lib/discover-title'
import { BRAZILIAN_GENRES, getGenreFilterLabel, MORE_GENRES } from '../lib/genres'
import { useLocationStore } from '../stores/location-store'
import { useCountryOptions } from './use-country-options'
import { useUpdateSearch } from './use-update-search'

const DEFAULT_SORT = 'popular'

export function useDiscoverFilters() {
  const { t } = useTranslation()
  const { homeCountry } = useSettings().settings
  const search = useSearch({ from: '/' })
  const update = useUpdateSearch()
  const defaultCountry = getDefaultCountry(homeCountry, search.q)
  const country = search.country ?? defaultCountry
  const requestLocation = useLocationStore((state) => state.request)
  const [anyCountry, ...countries] = useCountryOptions(
    country === NEARBY ? ANY_COUNTRY : country,
  )

  const listGenres = (genres: readonly string[], group: string) =>
    genres.map((genre) => ({ value: genre, label: getGenreFilterLabel(genre, t), group }))

  return {
    country: {
      title: t('country'),
      value: country,
      defaultValue: defaultCountry,
      options: [
        ...(anyCountry ? [anyCountry] : []),
        { value: NEARBY, label: t('nearMe'), icon: Navigation },
        ...countries,
      ],
      onChange: (value: string) => {
        if (value === NEARBY) requestLocation()
        void update({ country: getChoice(value, defaultCountry), state: undefined })
      },
    },
    genre: {
      title: t('genre'),
      value: search.genre ?? ANY_OPTION,
      defaultValue: ANY_OPTION,
      options: [
        { value: ANY_OPTION, label: t('allGenres') },
        ...listGenres(BRAZILIAN_GENRES, t('genresFromBrazil')),
        ...listGenres(MORE_GENRES, t('moreGenres')),
      ],
      onChange: (value: string) => update({ genre: getChoice(value) }),
    },
    sort: {
      title: t('sortBy'),
      value: search.sort ?? DEFAULT_SORT,
      defaultValue: DEFAULT_SORT,
      options: STATION_SORTS.map((sort) => ({
        value: sort,
        label: t(SORT_MESSAGES[sort]),
      })),
      onChange: (value: string) => update({ sort: getChoice(value, DEFAULT_SORT) }),
    },
  }
}
