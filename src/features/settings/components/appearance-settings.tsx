import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useSettings } from '../hooks/use-settings'
import { SettingsGroup } from './settings-group'
import { SettingsSegment } from './settings-segment'
import { SettingsSwitch } from './settings-switch'

export function AppearanceSettings() {
  const { t } = useTranslation()
  const { settings, updateSettings } = useSettings()

  return (
    <SettingsGroup title={t('appearance')}>
      <SettingsSegment
        label={t('theme')}
        options={[
          { value: 'auto', label: t('themeAuto') },
          { value: 'light', label: t('themeLight') },
          { value: 'dark', label: t('themeDark') },
        ]}
        value={settings.theme}
        onChange={(theme) => updateSettings({ theme })}
      />
      <SettingsSwitch
        label={t('stationColor')}
        hint={t('stationColorHint')}
        checked={settings.stationColor}
        onChange={(stationColor) => updateSettings({ stationColor })}
      />
      <SettingsSegment
        label={t('navigation')}
        options={[
          { value: 'sidebar', label: t('sidebar') },
          { value: 'floating', label: t('navigationFloating') },
        ]}
        value={settings.navigation}
        onChange={(navigation) => updateSettings({ navigation })}
        className='max-md:hidden'
      />
      <SettingsSegment
        label={t('player')}
        options={[
          { value: 'bottom', label: t('playerBottom') },
          { value: 'side', label: t('playerSide') },
        ]}
        value={settings.playerPlacement}
        onChange={(playerPlacement) => updateSettings({ playerPlacement })}
        className='max-md:hidden'
      />
    </SettingsGroup>
  )
}
