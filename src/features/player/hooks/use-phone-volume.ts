import { useEffect } from 'react'

import { useMediaQuery } from '@/hooks/use-media-query'

import { usePlayerStore } from '../stores/player-store'

// The same screens as the `phone` variant in the styles.
const PHONE = '(pointer: coarse) and (width < 701px)'

/** Without a slider on the screen, the phone buttons need the whole range of the volume. */
export function usePhoneVolume() {
  const isPhone = useMediaQuery(PHONE)
  const setVolume = usePlayerStore((state) => state.setVolume)

  useEffect(() => {
    if (isPhone) setVolume(1)
  }, [isPhone, setVolume])
}
