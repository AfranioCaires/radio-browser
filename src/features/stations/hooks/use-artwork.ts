import { useCallback, useState } from 'react'

import { isFullBleed } from '../lib/is-full-bleed'
import type { Station } from '../lib/station'
import { getStationColor } from '../lib/station-color'
import { getStationInitials } from '../lib/station-initials'

type LoadedImage = { url: string; status: 'failed' | 'small' | 'large' }

function measure(image: HTMLImageElement): LoadedImage['status'] {
  const { naturalWidth, naturalHeight } = image
  if (naturalWidth === 0) return 'failed'

  return isFullBleed(naturalWidth, naturalHeight) ? 'large' : 'small'
}

export function useArtwork(station: Station) {
  const [loaded, setLoaded] = useState<LoadedImage | null>(null)
  const url = station.iconUrl
  const status = loaded?.url === url ? loaded.status : 'loading'

  const settle = useCallback(
    (image: HTMLImageElement) => setLoaded({ url, status: measure(image) }),
    [url],
  )

  // An image from the server can finish before hydration, and then `onLoad` never fires.
  const imageRef = useCallback(
    (image: HTMLImageElement | null) => {
      if (image?.complete) settle(image)
    },
    [settle],
  )

  return {
    imageUrl: status === 'failed' ? '' : url,
    isLoaded: status !== 'loading',
    isFullBleed: status === 'large',
    initials: getStationInitials(station.name),
    color: getStationColor(station.id),
    imageRef,
    onLoad: (event: { currentTarget: HTMLImageElement }) => settle(event.currentTarget),
    onError: () => setLoaded({ url, status: 'failed' }),
  }
}
