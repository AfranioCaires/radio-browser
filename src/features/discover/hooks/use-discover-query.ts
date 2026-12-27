import { useSearch } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'
import type { StationQuery } from '@/features/stations/api/search-stations'

import { getDefaultCountry } from '../lib/default-country'
import { ANY_COUNTRY, NEARBY } from '../lib/discover-search'
import { useLocationStore } from '../stores/location-store'

export function useDiscoverQuery(): StationQuery {
  const { q, country, state, genre, language, quality, sort } = useSearch({ from: '/' })
  const { homeCountry } = useSettings().settings
  const position = useLocationStore((store) => store.position)

  return useMemo(() => {
    const selected = country ?? getDefaultCountry(homeCountry, q)
    const isCountry = selected !== ANY_COUNTRY && selected !== NEARBY

    return {
      name: q,
      country: isCountry ? selected : '',
      state: isCountry ? state : undefined,
      near: (selected === NEARBY && position) || undefined,
      genre,
      language,
      quality,
      sort,
    }
  }, [q, country, state, genre, language, quality, sort, homeCountry, position])
}
