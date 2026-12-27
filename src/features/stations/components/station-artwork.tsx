import { cn } from '@/lib/cn'

import { useArtwork } from '../hooks/use-artwork'
import type { Station } from '../lib/station'

interface StationArtworkProps {
  station: Station
  framed?: boolean
  className?: string
}

export function StationArtwork({
  station,
  framed = false,
  className,
}: StationArtworkProps) {
  const artwork = useArtwork(station)
  const isPlate = framed && !artwork.isFullBleed

  return (
    <span
      aria-hidden
      className={cn(
        'relative isolate grid aspect-square shrink-0 place-items-center overflow-hidden rounded-lg bg-muted font-semibold text-white after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--glass)]',
        className,
      )}
      style={artwork.imageUrl ? undefined : { backgroundColor: artwork.color }}
    >
      {!artwork.imageUrl && artwork.initials}
      {artwork.imageUrl && isPlate && (
        <img
          src={artwork.imageUrl}
          alt=''
          loading='lazy'
          className='absolute -inset-1/5 -z-10 size-[140%] max-w-none object-cover blur-[28px] saturate-150'
        />
      )}
      {artwork.imageUrl && (
        <img
          ref={artwork.imageRef}
          src={artwork.imageUrl}
          alt=''
          loading='lazy'
          onLoad={artwork.onLoad}
          onError={artwork.onError}
          className={cn(
            'size-full object-cover opacity-0 transition-opacity duration-200',
            artwork.isLoaded && 'opacity-100',
            isPlate && 'size-[56%] rounded-[10%] bg-white object-contain shadow-floating',
          )}
        />
      )}
    </span>
  )
}
