import { useSearch } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'
import type { StationQuery } from '@/features/stations/api/search-stations'

import { getDefaultCountry } from '../lib/default-country'
import { ANY_COUNTRY } from '../lib/discover-search'

export function useDiscoverQuery(): StationQuery {
  const { q, country, state, genre, language, quality, sort } = useSearch({ from: '/' })
  const { homeCountry } = useSettings().settings

  return useMemo(() => {
    const selected = country ?? getDefaultCountry(homeCountry, q)

    return {
      name: q,
      country: selected === ANY_COUNTRY ? '' : selected,
      state: selected === ANY_COUNTRY ? undefined : state,
      genre,
      language,
      quality,
      sort,
    }
  }, [q, country, state, genre, language, quality, sort, homeCountry])
}
