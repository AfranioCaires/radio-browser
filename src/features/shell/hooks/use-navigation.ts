import { flushSync } from 'react-dom'

import { useSettings } from '@/features/settings/hooks/use-settings'
import { useIsMobile } from '@/hooks/use-is-mobile'

import { useOverlayStore } from '../stores/overlay-store'

export function useNavigation() {
  const { settings, updateSettings } = useSettings()
  const isMobile = useIsMobile()
  const setSearchOpen = useOverlayStore((state) => state.setSearchOpen)
  const isFloating = settings.navigation === 'floating'
  const isSidebarOpen = !isFloating && settings.sidebarOpen

  return {
    isFloating,
    isSidebarOpen,
    toggleSidebar: () => {
      if (!isFloating) updateSettings({ sidebarOpen: !isSidebarOpen })
    },
    focusSearch: () => {
      // A hidden field cannot receive focus until React shows it.
      if (!isMobile && !isSidebarOpen) flushSync(() => setSearchOpen(true))

      const fields = document.querySelectorAll<HTMLInputElement>('[data-search-field]')
      ;[...fields]
        .find((field) => field.offsetParent && !field.closest('[inert]'))
        ?.focus()
    },
  }
}
