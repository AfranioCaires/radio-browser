import { useNavigate, useSearch } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { STATION_SORTS } from '@/features/stations/api/search-stations'
import { getGenreLabel } from '@/features/stations/lib/genre-label'

import { getDefaultCountry } from '../lib/default-country'
import { discoverSearchSchema, GENRES } from '../lib/discover-search'
import { SORT_MESSAGES } from '../lib/discover-title'
import { useCountryOptions } from './use-country-options'

const ANY_GENRE = 'any'
const DEFAULT_SORT = 'popular'

export function useDiscoverFilters() {
  const { t } = useTranslation()
  const { homeCountry } = useSettings().settings
  const search = useSearch({ from: '/' })
  const navigate = useNavigate({ from: '/' })
  const defaultCountry = getDefaultCountry(homeCountry, search.q)
  const country = search.country ?? defaultCountry
  const countryOptions = useCountryOptions(country)

  const change =
    (field: 'country' | 'genre' | 'sort', defaultValue: string) => (value: string) =>
      navigate({
        search: (current) =>
          discoverSearchSchema.parse({
            ...current,
            [field]: value === defaultValue ? undefined : value,
          }),
      })

  return {
    country: {
      title: t('country'),
      value: country,
      defaultValue: defaultCountry,
      options: countryOptions,
      onChange: change('country', defaultCountry),
    },
    genre: {
      title: t('genre'),
      value: search.genre ?? ANY_GENRE,
      defaultValue: ANY_GENRE,
      options: [
        { value: ANY_GENRE, label: t('allGenres') },
        ...GENRES.map((genre) => ({ value: genre, label: getGenreLabel(genre, t) })),
      ],
      onChange: change('genre', ANY_GENRE),
    },
    sort: {
      title: t('sortBy'),
      value: search.sort ?? DEFAULT_SORT,
      defaultValue: DEFAULT_SORT,
      options: STATION_SORTS.map((sort) => ({
        value: sort,
        label: t(SORT_MESSAGES[sort]),
      })),
      onChange: change('sort', DEFAULT_SORT),
    },
  }
}
