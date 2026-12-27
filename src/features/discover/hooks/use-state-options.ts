import { useQuery } from '@tanstack/react-query'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { getStateTotals } from '@/features/stations/api/get-state-totals'

import { ANY_OPTION } from '../lib/any-option'
import { useCountries } from './use-countries'

export function useStateOptions(country: string | undefined, selected: string) {
  const { t, locale } = useTranslation()
  const countryName = useCountries()?.find(({ code }) => code === country)?.name ?? ''
  const { data: states } = useQuery({
    queryKey: ['states', countryName],
    queryFn: ({ signal }) => getStateTotals(countryName, signal),
    enabled: countryName !== '',
    staleTime: Infinity,
  })
  const known = states ?? (selected === ANY_OPTION ? [] : [{ name: selected, total: 0 }])

  return [
    { value: ANY_OPTION, label: t('allStates') },
    ...known.map(({ name, total }) => ({
      value: name,
      label: name,
      detail: total ? total.toLocaleString(locale) : undefined,
    })),
  ]
}
