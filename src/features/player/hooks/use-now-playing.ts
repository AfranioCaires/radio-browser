import { useOverlayContainer } from '@/components/ui/sheet/overlay-container'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import type { Station } from '@/features/stations/lib/station'
import { useBackButton } from '@/hooks/use-back-button'

export function useNowPlaying(station: Station | null) {
  const isRequested = useOverlayStore((state) => state.isNowPlayingOpen)
  const setOpen = useOverlayStore((state) => state.setNowPlayingOpen)
  const container = useOverlayContainer((state) => state.container)
  const setContainer = useOverlayContainer((state) => state.setContainer)
  const isOpen = isRequested && station !== null
  useBackButton(isOpen, () => setOpen(false))

  return {
    isOpen,
    setOpen,
    setContainer,
    keepOpenForLayerAbove: (event: KeyboardEvent) => {
      if (container?.hasChildNodes()) event.preventDefault()
    },
  }
}
