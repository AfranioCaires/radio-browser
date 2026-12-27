import { create } from 'zustand'

interface OverlayContainerState {
  container: HTMLElement | null
  setContainer: (container: HTMLElement | null) => void
}

// An open drawer blocks everything outside it, so dialogs above it have to render inside.
export const useOverlayContainer = create<OverlayContainerState>()((set) => ({
  container: null,
  setContainer: (container) => set({ container }),
}))
