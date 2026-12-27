import { useHydrated } from '@tanstack/react-router'

import { useHaptics } from '@/features/settings/hooks/use-haptics'

import { canSetVolume } from '../lib/can-set-volume'
import { usePlayerStore } from '../stores/player-store'
import { useElasticOvershoot } from './use-elastic-overshoot'

export function useVolumeControl() {
  const isHydrated = useHydrated()
  const { vibrate } = useHaptics()
  const elastic = useElasticOvershoot(vibrate)
  const { volume, isMuted, setVolume, toggleMute } = usePlayerStore()
  const { overshoot, scaleX, scaleY, isDragging } = elastic

  return {
    ...elastic,
    isSupported: !isHydrated || canSetVolume(),
    isMuted,
    level: isMuted ? 0 : Math.round(volume * 100),
    setLevel: (level: number) => setVolume(level / 100),
    toggleMute,
    trackStyle: {
      transformOrigin: overshoot < 0 ? 'right' : 'left',
      transform: overshoot ? `scale(${scaleX}, ${scaleY})` : undefined,
    },
    quietIconStyle: { translate: overshoot < 0 ? `${overshoot}px` : undefined },
    loudIconStyle: { translate: overshoot > 0 ? `${overshoot}px` : undefined },
    springClassName:
      isDragging && overshoot
        ? ''
        : 'transition-[transform,translate] duration-460 ease-elastic',
  }
}
