import { Slider } from '@base-ui/react/slider'

import { SpeakerIcon } from '@/components/icons/speaker-icon'
import { SpeakerLowIcon } from '@/components/icons/speaker-low-icon'
import { SpeakerMutedIcon } from '@/components/icons/speaker-muted-icon'
import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { cn } from '@/lib/cn'

import { useVolumeControl } from '../hooks/use-volume-control'

export function VolumeControl({ large = false }: { large?: boolean }) {
  const { t } = useTranslation()
  const volume = useVolumeControl()
  if (!volume.isSupported) return null

  const AudibleIcon = large ? SpeakerLowIcon : SpeakerIcon
  const QuietIcon = volume.isMuted ? SpeakerMutedIcon : AudibleIcon

  return (
    <div className={cn('flex items-center text-soft', large && '-mx-3 phone:hidden')}>
      <IconButton
        label={volume.isMuted ? t('unmute') : t('mute')}
        onClick={volume.toggleMute}
        className={volume.springClassName}
        style={volume.quietIconStyle}
      >
        <QuietIcon />
      </IconButton>
      <Slider.Root
        aria-label={t('volume')}
        value={volume.level}
        onValueChange={volume.setLevel}
        className={cn('min-w-0 flex-1', !large && 'w-28 flex-none')}
      >
        <Slider.Control
          ref={volume.trackRef}
          data-vaul-no-drag
          onPointerDown={volume.onPointerDown}
          className='flex h-8 cursor-pointer touch-none items-center'
        >
          <Slider.Track
            className={cn(
              'h-1 w-full rounded-full bg-rail',
              volume.isDragging && 'h-2',
              volume.springClassName,
            )}
            style={volume.trackStyle}
          >
            <Slider.Indicator className='rounded-full bg-foreground' />
            <Slider.Thumb
              getAriaLabel={() => t('volume')}
              className='size-3.5 rounded-full bg-white shadow-[0_0_0_0.5px_hsl(0_0%_0%/0.2),0_1px_4px_hsl(0_0%_0%/0.3)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground'
            />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      {large && (
        <span
          aria-hidden
          className={cn(
            'grid size-11 shrink-0 place-items-center',
            volume.springClassName,
          )}
          style={volume.loudIconStyle}
        >
          <SpeakerIcon className='size-5' />
        </span>
      )}
    </div>
  )
}
