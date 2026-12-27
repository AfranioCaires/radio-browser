import { FavoriteButton } from '@/features/favorites/components/favorite-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { usePlayerStatus } from '../hooks/use-player-status'
import { PlaySimilarButton } from './play-similar-button'
import { PlayerControls } from './player-controls'
import { PlayerMenu } from './player-menu'
import { PlayerSummary } from './player-summary'
import { VolumeControl } from './volume-control'

interface PlayerBarProps {
  station: Station
  className?: string
}

export function PlayerBar({ station, className }: PlayerBarProps) {
  const { t } = useTranslation()
  const { needsAlternative } = usePlayerStatus()

  return (
    <section
      aria-label={t('player')}
      className={cn(
        '@container glass-surface transition-[left,translate] duration-300 ease-drawer motion-reduce:transition-none max-md:glass-dock max-md:glass-flush md:h-16 md:rounded-panel starting:translate-y-full',
        className,
      )}
    >
      <div className='grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 pr-3 pl-2 @bar-actions:grid-cols-[minmax(0,1fr)_auto_auto] @bar-volume:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]'>
        <PlayerSummary station={station} />
        <div className='flex items-center'>
          <span className='md:hidden @bar-actions:hidden'>
            <FavoriteButton station={station} />
          </span>
          <PlayerControls />
        </div>
        <div className='flex items-center justify-end @max-bar-actions:hidden'>
          {needsAlternative ? (
            <PlaySimilarButton className='h-10 rounded-full text-[13px]' />
          ) : (
            <FavoriteButton station={station} />
          )}
          <PlayerMenu station={station} />
          <div className='@max-bar-volume:hidden'>
            <VolumeControl />
          </div>
        </div>
      </div>
    </section>
  )
}
