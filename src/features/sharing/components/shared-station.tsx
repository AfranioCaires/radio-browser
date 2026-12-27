import { Link } from '@tanstack/react-router'
import { X } from 'lucide-react'

import { PlayIcon } from '@/components/icons/play-icon'
import { Button } from '@/components/ui/button'
import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { StationArtwork } from '@/features/stations/components/station-artwork'
import { StationBackdrop } from '@/features/stations/components/station-backdrop'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

import { useSharedStation } from '../hooks/use-shared-station'

export function SharedStation({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { name, details } = useStationLabels(station)
  const { listen } = useSharedStation(station)

  return (
    <div className='fixed inset-0 isolate z-30 grid grid-rows-[64px_minmax(0,1fr)] overflow-hidden bg-background pt-(--safe-top) text-foreground scheme-dark'>
      <StationBackdrop station={station} className='-z-10' />
      <IconButton
        label={t('close')}
        nativeButton={false}
        render={<Link to='/' />}
        className='mx-3 mt-2.5'
      >
        <X />
      </IconButton>
      <div className='m-auto w-[min(380px,calc(100vw-48px))] pb-[calc(32px+var(--safe-bottom))] text-center'>
        <p className='mb-5 text-soft'>{t('sharedWithYou')}</p>
        <StationArtwork
          station={station}
          framed
          className='mx-auto w-[min(100%,calc(100dvh-400px-var(--safe-top)))] rounded-[20px] text-[88px] shadow-floating'
        />
        <h1
          dir='auto'
          className='mt-6 line-clamp-2 text-[22px]/7 font-semibold tracking-[-0.02em] wrap-anywhere'
        >
          {name}
        </h1>
        <p className='truncate text-soft'>{details}</p>
        <Button onClick={listen} className='mt-6 h-12 w-full rounded-full'>
          <PlayIcon />
          {t('listenNow')}
        </Button>
      </div>
    </div>
  )
}
