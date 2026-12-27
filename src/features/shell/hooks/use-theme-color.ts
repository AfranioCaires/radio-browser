import { usePlayerStore } from '@/features/player/stores/player-store'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { useStationTint } from '@/features/stations/hooks/use-station-tint'
import { useIsMobile } from '@/hooks/use-is-mobile'

import { getThemeColor, type Scheme } from '../lib/theme-color'
import { useOverlayStore } from '../stores/overlay-store'
import { useGlowStrength } from './use-glow-strength'

export function useThemeColor() {
  const { theme } = useSettings().settings
  const isMobile = useIsMobile()
  const station = usePlayerStore((state) => state.station)
  const isPlayerOpen = useOverlayStore((state) => state.isNowPlayingOpen)
  const tint = useStationTint(isMobile ? station : null)
  const glowStrength = useGlowStrength()

  const getColor = (system: Scheme) => {
    // The open player is always dark and its glow does not scroll away.
    if (isPlayerOpen && station) return getThemeColor('dark', tint)

    return getThemeColor(theme === 'auto' ? system : theme, tint, glowStrength)
  }

  return { light: getColor('light'), dark: getColor('dark') }
}
