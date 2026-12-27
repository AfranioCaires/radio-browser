import { Drawer } from '@base-ui/react/drawer'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { IconButton } from '@/components/ui/icon-button'
import { DragHandle } from '@/components/ui/sheet/drag-handle'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { StationBackdrop } from '@/features/stations/components/station-backdrop'
import type { Station } from '@/features/stations/lib/station'

import { NowPlayingContent } from './now-playing-content'

interface NowPlayingProps {
  station: Station | null
  children: ReactNode
}

export function NowPlaying({ station, children }: NowPlayingProps) {
  const { t } = useTranslation()
  const { isNowPlayingOpen, setNowPlayingOpen } = useOverlayStore()

  return (
    <Drawer.Root
      open={isNowPlayingOpen && station !== null}
      onOpenChange={setNowPlayingOpen}
    >
      <Drawer.Portal>
        <Drawer.Viewport className='fixed inset-0 z-30'>
          <Drawer.Popup
            aria-label={t('nowPlaying')}
            className='relative isolate grid h-full translate-y-(--drawer-swipe-movement-y) grid-rows-[64px_minmax(0,1fr)] overflow-hidden bg-background text-foreground scheme-dark transition-transform duration-500 ease-drawer outline-none data-ending-style:translate-y-full data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-starting-style:translate-y-full data-swiping:duration-0'
          >
            {station && (
              <>
                <StationBackdrop key={station.id} station={station} className='-z-10' />
                <DragHandle />
                <Drawer.Close
                  render={
                    <IconButton label={t('close')} className='mx-3 mt-2.5 max-md:mt-4' />
                  }
                >
                  <ChevronDown />
                </Drawer.Close>
                <NowPlayingContent station={station} />
              </>
            )}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
      {children}
    </Drawer.Root>
  )
}
