import { useQuery } from '@tanstack/react-query'

import { getCountryTotals } from '@/features/stations/api/get-country-totals'

export function useCountries() {
  const { data } = useQuery({
    queryKey: ['countries'],
    queryFn: ({ signal }) => getCountryTotals(signal),
    staleTime: Infinity,
  })

  return data
}
