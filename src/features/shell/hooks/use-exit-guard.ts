import { useCanGoBack } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { isActive, usePlayerStore } from '@/features/player/stores/player-store'
import { useBackButton } from '@/hooks/use-back-button'
import { useMediaQuery } from '@/hooks/use-media-query'
import { toast } from '@/lib/toast'

import { useOverlayStore } from '../stores/overlay-store'

const WARNING_MS = 2500

// Android closes an installed app when there is nowhere to go back to, and the radio stops with it.
export function useExitGuard() {
  const { t } = useTranslation()
  const canGoBack = useCanGoBack()
  const isInstalled = useMediaQuery('(display-mode: standalone)')
  const isPlaying = usePlayerStore((state) => isActive(state.status))
  const hasOverlay = useOverlayStore(
    (state) => state.isNowPlayingOpen || state.isSheetOpen,
  )
  const [isWarned, setWarned] = useState(false)
  const isGuarding = isInstalled && isPlaying && !canGoBack && !hasOverlay

  useBackButton(isGuarding && !isWarned, () => {
    toast(t('backToExit'))
    setWarned(true)
  })

  useEffect(() => {
    if (!isWarned) return

    const timer = setTimeout(() => setWarned(false), WARNING_MS)
    return () => clearTimeout(timer)
  }, [isWarned])
}
