import type { ReactNode } from 'react'

import { FavoriteButton } from '@/features/favorites/components/favorite-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { ShareButton } from '@/features/sharing/components/share-button'
import { cn } from '@/lib/cn'

import { useStationCard } from '../hooks/use-station-card'
import type { Station } from '../lib/station'
import { StationArtwork } from './station-artwork'
import { StationCardBadge } from './station-card-badge'

interface StationCardProps {
  station: Station
  queue: Station[]
  featured?: boolean
  distanceKm?: number
  /** Takes the place of the favourite button. */
  action?: ReactNode
}

export function StationCard({
  station,
  queue,
  featured = false,
  distanceKm,
  action,
}: StationCardProps) {
  const { t } = useTranslation()
  const { name, details, isCurrent, isActive, hasFailed, play } = useStationCard(
    station,
    queue,
    distanceKm,
  )

  return (
    <article className={cn('group/card min-w-0', featured && 'col-span-2 row-span-2')}>
      <div className='relative'>
        <button
          type='button'
          aria-label={t('playStation', { name })}
          onClick={play}
          className='block w-full pressable rounded-xl active:scale-[0.98]'
        >
          <StationArtwork
            station={station}
            framed
            className={cn('w-full rounded-xl text-[40px]', hasFailed && 'opacity-35')}
          />
        </button>
        <ShareButton
          station={station}
          className='absolute top-2.5 right-2.5 size-10 bg-black/60 text-white opacity-0 group-focus-within/card:opacity-100 group-hover/card:opacity-100 hover:bg-black/75 pointer-coarse:hidden [&_svg]:size-[18px]'
        />
        <StationCardBadge isCurrent={isCurrent} isPlaying={isActive} />
      </div>
      <div className='mt-2.5 flex items-start gap-1'>
        <div className='min-w-0 flex-1'>
          <h2
            dir='auto'
            className={cn(
              'truncate font-medium',
              featured && 'text-xl/[26px] font-semibold tracking-[-0.02em]',
            )}
          >
            {name}
          </h2>
          <p className='truncate text-[13px]/[18px] text-muted-foreground'>
            {hasFailed ? t('offAir') : details}
          </p>
        </div>
        {action ?? (
          <FavoriteButton
            station={station}
            className='-mr-2.5 size-10 text-muted-foreground [&_svg]:size-[18px]'
          />
        )}
      </div>
    </article>
  )
}
