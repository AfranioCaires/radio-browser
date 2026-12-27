import { useQuery } from '@tanstack/react-query'

import type { Station } from '../lib/station'
import { getStationColor } from '../lib/station-color'
import { hslToRgb, tintSchema } from '../lib/station-tint'

export function useStationTint(station: Station | null) {
  const id = station?.id
  const hasIcon = Boolean(station?.iconUrl)
  const { data, isPending } = useQuery({
    queryKey: ['station-tint', id],
    // Other sites do not let the browser read the pixels of their images, so the server does it.
    queryFn: async ({ signal }) => {
      const response = await fetch(`/tint/${id}`, { signal })
      return tintSchema.parse(await response.json())
    },
    enabled: hasIcon,
    staleTime: Infinity,
  })
  if (!id || (hasIcon && isPending)) return null

  return data ?? hslToRgb(getStationColor(id))
}
