import { BackwardIcon } from '@/components/icons/backward-icon'
import { ForwardIcon } from '@/components/icons/forward-icon'
import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'
import { nudge } from '@/lib/micro-animations'

import { usePlayerStore } from '../stores/player-store'

interface StepButtonProps {
  direction: 1 | -1
  large?: boolean
}

export function StepButton({ direction, large = false }: StepButtonProps) {
  const { t } = useTranslation()
  const step = usePlayerStore((state) => state.step)
  const canStep = usePlayerStore((state) => state.queue.length > 1)
  const Icon = direction === 1 ? ForwardIcon : BackwardIcon

  return (
    <IconButton
      label={direction === 1 ? t('nextStation') : t('previousStation')}
      disabled={!canStep}
      className={cn(large && 'phone:size-16')}
      onClick={(event) => {
        nudge(event, direction)
        step(direction)
      }}
    >
      <Icon className={cn('size-6!', large && 'size-8! phone:size-9!')} />
    </IconButton>
  )
}
