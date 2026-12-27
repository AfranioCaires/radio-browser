import { create } from 'zustand'

import type { Station } from '@/features/stations/lib/station'

export type SheetContent =
  | { type: 'share' | 'edit' | 'song'; station: Station }
  | { type: 'settings' | 'shortcuts' }

interface OverlayState {
  sheet: SheetContent | null
  isSheetOpen: boolean
  isNowPlayingOpen: boolean
  isSearchOpen: boolean
  openSheet: (sheet: SheetContent) => void
  setSheetOpen: (isOpen: boolean) => void
  setNowPlayingOpen: (isOpen: boolean) => void
  setSearchOpen: (isOpen: boolean) => void
}

export const useOverlayStore = create<OverlayState>()((set) => ({
  sheet: null,
  isSheetOpen: false,
  isNowPlayingOpen: false,
  isSearchOpen: false,
  openSheet: (sheet) => set({ sheet, isSheetOpen: true }),
  setSheetOpen: (isSheetOpen) => set({ isSheetOpen }),
  setNowPlayingOpen: (isNowPlayingOpen) => set({ isNowPlayingOpen }),
  setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
}))
