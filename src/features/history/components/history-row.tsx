import { X } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { FavoriteButton } from '@/features/favorites/components/favorite-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { useHistoryRow } from '../hooks/use-history-row'
import type { HistoryEntry } from '../lib/history-entry'
import { HistoryArtwork } from './history-artwork'
import { SwipeRemoveButton } from './swipe-remove-button'

interface HistoryRowProps {
  entry: HistoryEntry
  queue: Station[]
}

export function HistoryRow({ entry, queue }: HistoryRowProps) {
  const { t } = useTranslation()
  const row = useHistoryRow(entry, queue)
  const { station } = entry

  return (
    <li className='group/row relative -mx-4 overflow-x-clip px-4 md:-mx-3 md:px-3'>
      <SwipeRemoveButton
        label={row.removeLabel}
        reveal={row.reveal}
        isDragging={row.isDragging}
        onClick={row.remove}
      />
      <div
        {...row.swipeProps}
        style={row.offset ? { translate: `${row.offset}px` } : undefined}
        className={cn(
          'relative -mx-4 flex h-19 touch-pan-y items-center gap-3.5 rounded-[22px] px-4 after:absolute after:right-4 after:bottom-0 after:left-[86px] after:h-px after:bg-border group-last/row:after:hidden md:-mx-3 md:h-17 md:rounded-xl md:px-3 md:after:right-3 md:after:left-[74px] md:hover:bg-glass md:hover:after:hidden',
          !row.isDragging &&
            'transition-[translate] duration-300 ease-drawer motion-reduce:transition-none pointer-coarse:transition-[translate,background-color]',
          row.offset < 0 && 'bg-glass after:hidden',
        )}
      >
        <button
          type='button'
          aria-label={t('playStation', { name: row.name })}
          onClick={row.play}
          className='flex h-full min-w-0 flex-1 items-center gap-3.5 rounded-xl text-left -outline-offset-2'
        >
          <HistoryArtwork
            station={station}
            isCurrent={row.isCurrent}
            isPlaying={row.isActive}
          />
          <span className='min-w-0 flex-1 md:flex md:items-center md:gap-4'>
            <span dir='auto' className='block truncate font-medium md:flex-1'>
              {row.name}
            </span>
            <span className='block truncate text-[13px]/[18px] text-muted-foreground md:w-2/5'>
              {row.hasFailed ? t('offAir') : row.details}
            </span>
          </span>
        </button>
        <span className='relative shrink-0 text-right text-[13px] text-muted-foreground tabular-nums md:w-20'>
          <span
            className={cn(
              'pointer-fine:group-hover/row:opacity-0 pointer-fine:group-has-focus-visible/row:opacity-0',
              row.isActive && 'font-medium text-foreground',
            )}
          >
            {row.time}
          </span>
          <IconButton
            label={row.removeLabel}
            onClick={row.remove}
            className='absolute top-1/2 -right-2.5 size-10 -translate-y-1/2 opacity-0 group-hover/row:opacity-100 group-has-focus-visible/row:opacity-100 pointer-coarse:hidden [&_svg]:size-[18px]'
          >
            <X />
          </IconButton>
        </span>
        <FavoriteButton
          station={station}
          className='-mr-3 -ml-2 text-muted-foreground [&_svg]:size-[18px]'
        />
      </div>
    </li>
  )
}
