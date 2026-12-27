import { useEffect, useEffectEvent } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useSettings } from '@/features/settings/hooks/use-settings'
import type { Station } from '@/features/stations/lib/station'
import { toast } from '@/lib/toast'

import { switchWhenOffAir } from '../lib/switch-when-off-air'

export function useOffAirSwitch() {
  const { t } = useTranslation()
  const isEnabled = useSettings().settings.switchWhenOffAir

  const announce = useEffectEvent((from: Station, to: Station) => {
    const getName = (station: Station) => station.name || t('unnamedStation')
    toast(t('switchedStation', { name: getName(from), next: getName(to) }))
  })

  useEffect(() => {
    if (isEnabled) return switchWhenOffAir((from, to) => announce(from, to))
  }, [isEnabled])
}
