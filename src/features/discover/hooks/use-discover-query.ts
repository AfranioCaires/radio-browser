import { useSearch } from '@tanstack/react-router'
import { useMemo } from 'react'

import { useSettings } from '@/features/settings/hooks/use-settings'
import type { StationQuery } from '@/features/stations/api/search-stations'

import { getDefaultCountry } from '../lib/default-country'
import { ANY_COUNTRY } from '../lib/discover-search'

export function useDiscoverQuery(): StationQuery {
  const { q, country, genre, sort } = useSearch({ from: '/' })
  const { homeCountry } = useSettings().settings

  return useMemo(() => {
    const selected = country ?? getDefaultCountry(homeCountry, q)

    return {
      name: q,
      country: selected === ANY_COUNTRY ? '' : selected,
      genre,
      sort,
    }
  }, [q, country, genre, sort, homeCountry])
}
