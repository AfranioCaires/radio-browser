import { useTranslation } from '@/features/i18n/hooks/use-translation'

import { AppearanceSettings } from './appearance-settings'
import { DeviceSettings } from './device-settings'
import { FavoritesSettings } from './favorites-settings'
import { RegionSettings } from './region-settings'
import { SoundSettings } from './sound-settings'

export function SettingsPanel() {
  const { t } = useTranslation()

  return (
    <>
      <AppearanceSettings />
      <RegionSettings />
      <SoundSettings />
      <DeviceSettings />
      <FavoritesSettings />
      <p className='text-center text-[13px]/[18px] text-muted-foreground'>
        {t('credits')}
      </p>
    </>
  )
}
