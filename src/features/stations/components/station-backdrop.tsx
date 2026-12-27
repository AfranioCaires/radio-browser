import { useSettings } from '@/features/settings/hooks/use-settings'
import { cn } from '@/lib/cn'

import { useArtwork } from '../hooks/use-artwork'
import type { Station } from '../lib/station'

interface StationBackdropProps {
  station: Station
  className?: string
}

const LAYER = 'absolute -inset-[30%] size-[160%] max-w-none blur-[90px] saturate-150'

export function StationBackdrop({ station, className }: StationBackdropProps) {
  const { stationColor } = useSettings().settings
  const { imageUrl, color, onError } = useArtwork(station)
  if (!stationColor) return null

  return (
    <div
      key={station.id}
      aria-hidden
      className={cn(
        'absolute inset-0 overflow-hidden transition-opacity duration-300 after:absolute after:inset-0 after:bg-shade starting:opacity-0',
        className,
      )}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=''
          onError={onError}
          className={cn(LAYER, 'object-cover opacity-90')}
        />
      ) : (
        <span className={LAYER} style={{ backgroundColor: color }} />
      )}
    </div>
  )
}
