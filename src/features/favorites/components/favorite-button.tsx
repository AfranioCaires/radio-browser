import { Heart } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'
import { pop } from '@/lib/micro-animations'

import { useFavorite } from '../hooks/use-favorite'

interface FavoriteButtonProps {
  station: Station
  className?: string
}

export function FavoriteButton({ station, className }: FavoriteButtonProps) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const { isFavorite, toggleFavorite } = useFavorite(station)

  return (
    <IconButton
      label={isFavorite ? t('removeFavorite', { name }) : t('addFavorite', { name })}
      className={cn(className, isFavorite && 'text-foreground')}
      onClick={(event) => {
        if (!isFavorite) pop(event)
        toggleFavorite()
      }}
    >
      <Heart
        className={cn(
          'fill-current transition-[fill-opacity] duration-150 [fill-opacity:0]',
          isFavorite && '[fill-opacity:1]',
        )}
      />
    </IconButton>
  )
}
