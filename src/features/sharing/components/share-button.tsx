import { Share } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

interface ShareButtonProps {
  station: Station
  className?: string
}

export function ShareButton({ station, className }: ShareButtonProps) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <IconButton
      label={t('shareNamed', { name })}
      onClick={() => openSheet({ type: 'share', station })}
      className={className}
    >
      <Share />
    </IconButton>
  )
}
