import { ChevronDown } from 'lucide-react'
import { Drawer } from 'vaul'

import { IconButton } from '@/components/ui/icon-button'
import { DragHandle } from '@/components/ui/sheet/drag-handle'
import { useDrawerFocus } from '@/components/ui/sheet/use-drawer-focus'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationBackdrop } from '@/features/stations/components/station-backdrop'
import type { Station } from '@/features/stations/lib/station'

import { useNowPlaying } from '../hooks/use-now-playing'
import { NowPlayingContent } from './now-playing-content'

export function NowPlaying({ station }: { station: Station | null }) {
  const { t } = useTranslation()
  const focus = useDrawerFocus()
  const { isOpen, setOpen, setContainer, keepOpenForLayerAbove } = useNowPlaying(station)

  return (
    <Drawer.Root open={isOpen} onOpenChange={setOpen}>
      <Drawer.Portal>
        <Drawer.Content
          aria-describedby={undefined}
          {...focus}
          onEscapeKeyDown={keepOpenForLayerAbove}
          onPointerDownOutside={(event) => event.preventDefault()}
          className='fixed inset-0 z-30 outline-none'
        >
          <Drawer.Title className='sr-only'>{t('nowPlaying')}</Drawer.Title>
          {station && (
            <div className='relative isolate h-full bg-background pt-(--safe-top) text-foreground scheme-dark shadow-[0_48px_0_var(--background)]'>
              <StationBackdrop key={station.id} station={station} className='-z-10' />
              <div className='relative grid h-full grid-rows-[64px_minmax(0,1fr)]'>
                <DragHandle />
                <Drawer.Close asChild>
                  <IconButton label={t('close')} className='mx-3 mt-2.5 max-md:mt-4'>
                    <ChevronDown />
                  </IconButton>
                </Drawer.Close>
                <NowPlayingContent station={station} />
              </div>
            </div>
          )}
          <div ref={setContainer} data-vaul-no-drag />
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
