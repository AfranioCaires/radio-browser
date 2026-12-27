import { useEffect } from 'react'

import { useFavoritesStore } from '@/features/favorites/stores/favorites-store'
import { useHistoryRecorder } from '@/features/history/hooks/use-history-recorder'
import { useHistoryStore } from '@/features/history/stores/history-store'
import { useListenCount } from '@/features/player/hooks/use-listen-count'
import { useOffAirSwitch } from '@/features/player/hooks/use-off-air-switch'
import { usePhoneVolume } from '@/features/player/hooks/use-phone-volume'
import { usePlayerPreferences } from '@/features/player/hooks/use-player-preferences'
import { usePlayerStore } from '@/features/player/stores/player-store'
import { useButtonHaptics } from '@/features/settings/hooks/use-button-haptics'
import { useSettings } from '@/features/settings/hooks/use-settings'
import { useSongLookup } from '@/features/songs/hooks/use-song-lookup'
import { useSongHistoryStore } from '@/features/songs/stores/song-history-store'
import { useIsMobile } from '@/hooks/use-is-mobile'
import { useMediaQuery } from '@/hooks/use-media-query'

import { getPlayerLayout } from '../lib/player-layout'
import { useAppLaunch } from './use-app-launch'
import { useExitGuard } from './use-exit-guard'
import { useKeyboardShortcuts } from './use-keyboard-shortcuts'
import { useNavigation } from './use-navigation'
import { useServiceWorker } from './use-service-worker'
import { useUpdateNotice } from './use-update-notice'

const FITS_PANEL = '(min-width: 1100px)'

export function useAppShell() {
  const { settings } = useSettings()
  const { isFloating, isSidebarOpen, focusSearch, toggleSidebar } = useNavigation()
  const isMobile = useIsMobile()
  const fitsPanel = useMediaQuery(FITS_PANEL)
  const station = usePlayerStore((state) => state.station)

  useEffect(() => {
    useFavoritesStore.getState().load()
    useHistoryStore.getState().load()
    useSongHistoryStore.getState().load()
  }, [])
  useHistoryRecorder()
  useListenCount()
  useOffAirSwitch()
  usePlayerPreferences()
  usePhoneVolume()
  useButtonHaptics()
  const { openSong } = useSongLookup(station)
  useKeyboardShortcuts({ openSong, focusSearch, toggleSidebar })
  useServiceWorker()
  useAppLaunch(focusSearch)
  useUpdateNotice()
  useExitGuard()

  return {
    station,
    isFloating,
    isSidebarOpen,
    playerLayout: getPlayerLayout(settings, { isMobile, fitsPanel }),
  }
}
