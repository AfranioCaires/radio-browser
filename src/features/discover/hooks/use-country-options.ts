import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { getRegionName } from '@/features/i18n/lib/region-name'
import { getCountryTotals } from '@/features/stations/api/get-country-totals'

import { ANY_COUNTRY } from '../lib/discover-search'

export function useCountryOptions(selected: string) {
  const { t, locale } = useTranslation()
  const { data: countries } = useQuery({
    queryKey: ['countries'],
    queryFn: ({ signal }) => getCountryTotals(signal),
    staleTime: Infinity,
  })

  return useMemo(() => {
    const known =
      countries ?? (selected === ANY_COUNTRY ? [] : [{ code: selected, total: 0 }])
    const options = known
      .map(({ code, total }) => ({
        value: code,
        label: getRegionName(code, locale),
        detail: total ? total.toLocaleString(locale) : undefined,
      }))
      .toSorted((a, b) => a.label.localeCompare(b.label, locale))

    return [{ value: ANY_COUNTRY, label: t('allCountries') }, ...options]
  }, [countries, selected, locale, t])
}
