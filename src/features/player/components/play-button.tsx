import { Button } from '@base-ui/react/button'

import { PauseIcon } from '@/components/icons/pause-icon'
import { PlayIcon } from '@/components/icons/play-icon'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { usePlayerStatus } from '../hooks/use-player-status'
import { usePlayerStore } from '../stores/player-store'

const ICON =
  'col-start-1 row-start-1 transition-[opacity,scale,filter] duration-150 ease-out'
const HIDDEN_ICON = 'scale-90 opacity-0 blur-[2px]'

export function PlayButton({ large = false }: { large?: boolean }) {
  const { t } = useTranslation()
  const { isActive, isConnecting } = usePlayerStatus()
  const toggle = usePlayerStore((state) => state.toggle)

  return (
    <Button
      aria-label={isActive ? t('pause') : t('play')}
      onClick={toggle}
      className={cn(
        'relative grid size-11 shrink-0 pressable place-items-center rounded-full bg-primary text-primary-foreground',
        large && 'size-16 phone:size-19',
      )}
    >
      <PauseIcon
        className={cn(
          ICON,
          large ? 'size-[26px] phone:size-8' : 'size-5',
          !isActive && HIDDEN_ICON,
        )}
      />
      <PlayIcon
        className={cn(
          ICON,
          large ? 'size-[26px] phone:size-8' : 'size-5',
          isActive && HIDDEN_ICON,
        )}
      />
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute -inset-[5px] rounded-full border-2 border-transparent border-t-foreground opacity-0 transition-opacity duration-150',
          isConnecting && 'animate-spin opacity-100 delay-200',
        )}
      />
    </Button>
  )
}
