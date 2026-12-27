import { useTranslation } from '@/features/i18n/hooks/use-translation'

import type { Station } from '../lib/station'
import { getStationLabels } from '../lib/station-labels'

export function useStationLabels(station: Station) {
  const { t, locale } = useTranslation()

  return getStationLabels(station, t, locale)
}
