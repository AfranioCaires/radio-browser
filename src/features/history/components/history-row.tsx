import { SwipeRow } from '@/components/ui/swipe-row/swipe-row'
import { SwipeRowTime } from '@/components/ui/swipe-row/swipe-row-time'
import { FavoriteButton } from '@/features/favorites/components/favorite-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { useHistoryRow } from '../hooks/use-history-row'
import type { HistoryEntry } from '../lib/history-entry'
import { HistoryArtwork } from './history-artwork'

interface HistoryRowProps {
  entry: HistoryEntry
  queue: Station[]
}

export function HistoryRow({ entry, queue }: HistoryRowProps) {
  const { t } = useTranslation()
  const row = useHistoryRow(entry, queue)
  const { station } = entry

  return (
    <SwipeRow removeLabel={row.removeLabel} onRemove={row.remove}>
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
      <SwipeRowTime
        time={row.time}
        isActive={row.isActive}
        removeLabel={row.removeLabel}
        onRemove={row.remove}
      />
      <FavoriteButton
        station={station}
        className='-mr-3 -ml-2 text-muted-foreground [&_svg]:size-[18px]'
      />
    </SwipeRow>
  )
}
