import { useMemo } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { getRegionName } from '@/features/i18n/lib/region-name'

import { ANY_COUNTRY } from '../lib/discover-search'
import { orderCountries } from '../lib/order-countries'
import { useCountries } from './use-countries'

export function useCountryOptions(selected: string) {
  const { t, locale } = useTranslation()
  const countries = useCountries()

  return useMemo(() => {
    const known =
      countries ?? (selected === ANY_COUNTRY ? [] : [{ code: selected, total: 0 }])
    const options = known.map(({ code, total }) => ({
      value: code,
      label: getRegionName(code, locale),
      detail: total ? total.toLocaleString(locale) : undefined,
    }))

    return [
      { value: ANY_COUNTRY, label: t('allCountries') },
      ...orderCountries(options, selected, locale),
    ]
  }, [countries, selected, locale, t])
}
