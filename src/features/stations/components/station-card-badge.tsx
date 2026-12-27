import { PlayIcon } from '@/components/icons/play-icon'
import { cn } from '@/lib/cn'

import { PlayingBars } from './playing-bars'

interface StationCardBadgeProps {
  isCurrent: boolean
  isPlaying: boolean
}

export function StationCardBadge({ isCurrent, isPlaying }: StationCardBadgeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute right-2.5 bottom-2.5 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground opacity-0 transition-opacity duration-150 group-focus-within/card:opacity-100 group-hover/card:opacity-100 pointer-coarse:opacity-0',
        isCurrent && 'opacity-100 pointer-coarse:opacity-100',
      )}
    >
      {isCurrent ? (
        <PlayingBars moving={isPlaying} />
      ) : (
        <PlayIcon className='size-[18px]' />
      )}
    </span>
  )
}
