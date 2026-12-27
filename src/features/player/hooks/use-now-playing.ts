import { useOverlayContainer } from '@/components/ui/sheet/overlay-container'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import type { Station } from '@/features/stations/lib/station'

export function useNowPlaying(station: Station | null) {
  const isRequested = useOverlayStore((state) => state.isNowPlayingOpen)
  const setOpen = useOverlayStore((state) => state.setNowPlayingOpen)
  const container = useOverlayContainer((state) => state.container)
  const setContainer = useOverlayContainer((state) => state.setContainer)

  return {
    isOpen: isRequested && station !== null,
    setOpen,
    setContainer,
    keepOpenForLayerAbove: (event: KeyboardEvent) => {
      if (container?.hasChildNodes()) event.preventDefault()
    },
  }
}
