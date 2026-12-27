import { useSearch } from '@tanstack/react-router'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { getLanguageName } from '@/features/i18n/lib/language-name'
import { STATION_LANGUAGES } from '@/features/stations/lib/station-language'
import {
  QUALITY_MESSAGES,
  STATION_QUALITIES,
} from '@/features/stations/lib/station-quality'

import { ANY_OPTION, getChoice } from '../lib/any-option'
import { useDiscoverQuery } from './use-discover-query'
import { useStateOptions } from './use-state-options'
import { useUpdateSearch } from './use-update-search'

export function useMoreFilters() {
  const { t, locale } = useTranslation()
  const { language, quality } = useSearch({ from: '/' })
  const { country, state } = useDiscoverQuery()
  const update = useUpdateSearch()
  const stateOptions = useStateOptions(country, state ?? ANY_OPTION)

  return {
    activeCount: [state, language, quality].filter(Boolean).length,
    clear: () => update({ state: undefined, language: undefined, quality: undefined }),
    state: {
      title: t('state'),
      isAvailable: stateOptions.length > 1,
      value: state ?? ANY_OPTION,
      options: stateOptions,
      // The country goes along because searching by name changes the default one.
      onChange: (value: string) => update({ state: getChoice(value), country }),
      search: { label: t('searchState'), emptyMessage: t('noStateFound') },
    },
    language: {
      title: t('language'),
      value: language ?? ANY_OPTION,
      options: [
        { value: ANY_OPTION, label: t('allLanguages') },
        ...STATION_LANGUAGES.map((code) => ({
          value: code,
          label: getLanguageName(code, locale),
        })),
      ],
      onChange: (value: string) => update({ language: getChoice(value) }),
      search: { label: t('searchLanguage'), emptyMessage: t('noLanguageFound') },
    },
    quality: {
      title: t('quality'),
      value: quality ?? ANY_OPTION,
      options: [
        { value: ANY_OPTION, label: t('anyQuality') },
        ...STATION_QUALITIES.map((value) => ({
          value,
          label: t(QUALITY_MESSAGES[value]),
        })),
      ],
      onChange: (value: string) => update({ quality: getChoice(value) }),
    },
  }
}
