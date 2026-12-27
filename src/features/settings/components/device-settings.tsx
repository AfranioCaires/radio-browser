import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useHaptics } from '../hooks/use-haptics'
import { useInstallPrompt } from '../hooks/use-install-prompt'
import { useSettings } from '../hooks/use-settings'
import { SettingsAction } from './settings-action'
import { SettingsGroup } from './settings-group'
import { SettingsSwitch } from './settings-switch'

export function DeviceSettings() {
  const { t } = useTranslation()
  const { settings, updateSettings } = useSettings()
  const { isSupported: supportsHaptics } = useHaptics()
  const { canInstall, install } = useInstallPrompt()

  return (
    <>
      {supportsHaptics && (
        <SettingsGroup title={t('touch')}>
          <SettingsSwitch
            label={t('haptics')}
            hint={t('hapticsHint')}
            checked={settings.haptics}
            onChange={(haptics) => updateSettings({ haptics })}
          />
        </SettingsGroup>
      )}
      {canInstall && (
        <SettingsGroup title={t('app')}>
          <SettingsAction
            label={t('installApp')}
            hint={t('installAppHint')}
            onClick={install}
          />
        </SettingsGroup>
      )}
    </>
  )
}
