import { usePlayerStore } from '@/features/player/stores/player-store'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { useStationTint } from '@/features/stations/hooks/use-station-tint'
import { useIsMobile } from '@/hooks/use-is-mobile'

import { getThemeColor, type Scheme } from '../lib/theme-color'

export function useThemeColor() {
  const { theme, stationColor } = useSettings().settings
  const isMobile = useIsMobile()
  const station = usePlayerStore((state) => state.station)
  const tint = useStationTint(isMobile && stationColor ? station : null)

  const getColor = (system: Scheme) =>
    getThemeColor(theme === 'auto' ? system : theme, tint)

  return { light: getColor('light'), dark: getColor('dark') }
}
