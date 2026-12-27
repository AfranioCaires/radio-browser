import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'
import {
  getStationQuality,
  QUALITY_MESSAGES,
} from '@/features/stations/lib/station-quality'

import { isActive, usePlayerStore } from '../stores/player-store'

export function useQuality(station: Station) {
  const { t } = useTranslation()
  const versions = station.versions ?? []

  return {
    hasChoice: versions.length > 1,
    value: String(station.bitrate),
    options: versions.map(({ bitrate }) => ({
      value: String(bitrate),
      label: t(QUALITY_MESSAGES[getStationQuality(bitrate)]),
      detail: `${bitrate} kbps`,
    })),
    choose: (value: string) => {
      const version = versions.find(({ bitrate }) => String(bitrate) === value)
      if (!version || version.streamUrl === station.streamUrl) return

      const { status, play, updateStation } = usePlayerStore.getState()
      const change = isActive(status) ? play : updateStation
      change({ ...station, ...version })
    },
  }
}
