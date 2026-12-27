import { cn } from '@/lib/cn'

interface PlayingBarsProps {
  moving: boolean
}

const BAR = 'h-full w-[3px] origin-bottom animate-bars rounded-full bg-current'

export function PlayingBars({ moving }: PlayingBarsProps) {
  const playState = moving ? '' : '[animation-play-state:paused]'

  return (
    <span aria-hidden className='inline-flex h-3.5 items-end gap-0.5'>
      <span className={cn(BAR, playState)} />
      <span className={cn(BAR, playState, '[animation-delay:-0.35s]')} />
      <span className={cn(BAR, playState, '[animation-delay:-0.6s]')} />
    </span>
  )
}
