import { Music } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { Tooltip } from '@/components/ui/tooltip'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { useSongLookup } from '../hooks/use-song-lookup'

interface SongButtonProps {
  station: Station
  className?: string
}

export function SongButton({ station, className }: SongButtonProps) {
  const { t } = useTranslation()
  const { isUnavailable, openSong } = useSongLookup(station)

  return (
    <Tooltip text={t('songMissingBody')} disabled={!isUnavailable}>
      <IconButton
        label={t('whatSong')}
        title={isUnavailable ? undefined : t('whatSong')}
        aria-disabled={isUnavailable}
        onClick={openSong}
        className={cn(className, isUnavailable && 'opacity-40 hover:bg-transparent')}
      >
        <Music />
      </IconButton>
    </Tooltip>
  )
}
