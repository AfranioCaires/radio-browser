import { Pencil } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'

export function EditFavoriteButton({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <IconButton
      label={t('editNamed', { name })}
      onClick={() => openSheet({ type: 'edit', station })}
      className='size-10 text-muted-foreground [&_svg]:size-[18px]'
    >
      <Pencil />
    </IconButton>
  )
}
