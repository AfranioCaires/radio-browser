import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { useSettings } from '../hooks/use-settings'
import { playFadeExample } from '../lib/play-fade-example'
import { SettingsGroup } from './settings-group'
import { SettingsSwitch } from './settings-switch'

export function SoundSettings() {
  const { t } = useTranslation()
  const { settings, updateSettings } = useSettings()

  return (
    <SettingsGroup title={t('sound')}>
      <SettingsSwitch
        label={t('fadeSound')}
        hint={t('fadeSoundHint')}
        checked={settings.fadeSound}
        onChange={(fadeSound) => updateSettings({ fadeSound })}
      >
        <button
          type='button'
          onClick={() => playFadeExample(settings.fadeSound)}
          className='-ml-1.5 h-7 pressable rounded-md px-1.5 text-[13px] underline underline-offset-3'
        >
          {t('hearExample')}
        </button>
      </SettingsSwitch>
      <SettingsSwitch
        label={t('reconnect')}
        hint={t('reconnectHint')}
        checked={settings.reconnect}
        onChange={(reconnect) => updateSettings({ reconnect })}
      />
      <SettingsSwitch
        label={t('switchWhenOffAir')}
        hint={t('switchWhenOffAirHint')}
        checked={settings.switchWhenOffAir}
        onChange={(switchWhenOffAir) => updateSettings({ switchWhenOffAir })}
      />
      <SettingsSwitch
        label={t('rememberStation')}
        hint={t('rememberStationHint')}
        checked={settings.rememberStation}
        onChange={(rememberStation) => updateSettings({ rememberStation })}
      />
    </SettingsGroup>
  )
}
