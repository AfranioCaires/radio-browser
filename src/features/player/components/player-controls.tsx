import { cn } from '@/lib/cn'

import { PlayButton } from './play-button'
import { StepButton } from './step-button'

export function PlayerControls({ large = false }: { large?: boolean }) {
  return (
    <div
      className={cn(
        'flex items-center gap-3',
        large
          ? 'justify-center gap-7 phone:justify-between phone:px-7'
          : 'max-md:@max-bar-actions:[&>:not(:nth-child(2))]:hidden',
      )}
    >
      <StepButton direction={-1} large={large} />
      <PlayButton large={large} />
      <StepButton direction={1} large={large} />
    </div>
  )
}
