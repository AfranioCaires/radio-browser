import { useCallback } from 'react'

import { useMediaQuery } from '@/hooks/use-media-query'

import { useSettings } from './use-settings'

const TAP_MS = 8

export function useHaptics() {
  const { haptics } = useSettings().settings
  const isTouch = useMediaQuery('(pointer: coarse)')
  const isSupported = isTouch && 'vibrate' in navigator

  const vibrate = useCallback(() => {
    if (haptics && isSupported) navigator.vibrate(TAP_MS)
  }, [haptics, isSupported])

  return { isSupported, vibrate }
}
