import { Menu } from '@base-ui/react/menu'
import { Music } from 'lucide-react'

import { menuItemStyles } from '@/components/ui/menu/menu-styles'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import type { Station } from '@/features/stations/lib/station'

import { useSongLookup } from '../hooks/use-song-lookup'

export function SongMenuItem({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { isUnavailable, openSong } = useSongLookup(station)

  return (
    <Menu.Item disabled={isUnavailable} onClick={openSong} className={menuItemStyles}>
      <Music />
      <span>
        {t('whatSong')}
        {isUnavailable && (
          <span className='block max-w-48 text-xs/4 text-muted-foreground'>
            {t('songMissingBody')}
          </span>
        )}
      </span>
    </Menu.Item>
  )
}
