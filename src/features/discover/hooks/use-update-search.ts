import { useNavigate } from '@tanstack/react-router'

import { discoverSearchSchema, type DiscoverSearch } from '../lib/discover-search'

type SearchChange = Partial<Record<keyof DiscoverSearch, string | undefined>>

export function useUpdateSearch() {
  const navigate = useNavigate({ from: '/' })

  return (change: SearchChange) =>
    navigate({
      search: (current) => discoverSearchSchema.parse({ ...current, ...change }),
    })
}
