import { useCountryOptions } from '@/features/discover/hooks/use-country-options'
import { ANY_COUNTRY } from '@/features/discover/lib/discover-search'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { LOCALE_NAMES, LOCALES, type Locale } from '@/features/i18n/lib/locales'

import { useSettings } from '../hooks/use-settings'
import { SettingsGroup } from './settings-group'
import { SettingsPicker } from './settings-picker'

const LOCALE_OPTIONS = LOCALES.map((locale) => ({
  value: locale,
  label: LOCALE_NAMES[locale],
}))

export function RegionSettings() {
  const { t } = useTranslation()
  const { settings, updateSettings } = useSettings()
  const country = settings.homeCountry || ANY_COUNTRY

  return (
    <SettingsGroup title={t('languageAndRegion')}>
      <SettingsPicker
        label={t('language')}
        options={LOCALE_OPTIONS}
        value={settings.locale}
        onChange={(locale) => updateSettings({ locale: locale as Locale })}
      />
      <SettingsPicker
        label={t('homeCountry')}
        options={useCountryOptions(country)}
        value={country}
        onChange={(value) =>
          updateSettings({ homeCountry: value === ANY_COUNTRY ? '' : value })
        }
        search={{ label: t('searchCountry'), emptyMessage: t('noCountryFound') }}
      />
    </SettingsGroup>
  )
}
