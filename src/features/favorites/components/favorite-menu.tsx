import { Menu } from '@base-ui/react/menu'
import { Ellipsis, Pencil, Share, Trash2 } from 'lucide-react'

import { IconButton } from '@/components/ui/icon-button'
import { menuItemStyles, menuPopupStyles } from '@/components/ui/menu/menu-styles'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { useStationLabels } from '@/features/stations/hooks/use-station-labels'
import type { Station } from '@/features/stations/lib/station'
import { cn } from '@/lib/cn'

import { useFavorite } from '../hooks/use-favorite'

export function FavoriteMenu({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { name } = useStationLabels(station)
  const { toggleFavorite } = useFavorite(station)
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <IconButton
            label={t('moreNamed', { name })}
            className='-mr-2.5 size-10 data-popup-open:bg-glass'
          />
        }
      >
        <Ellipsis />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          align='end'
          sideOffset={4}
          collisionPadding={16}
          className='z-30'
        >
          <Menu.Popup className={menuPopupStyles}>
            <Menu.Item
              className={menuItemStyles}
              onClick={() => openSheet({ type: 'share', station })}
            >
              <Share />
              {t('share')}
            </Menu.Item>
            <Menu.Item
              className={menuItemStyles}
              onClick={() => openSheet({ type: 'edit', station })}
            >
              <Pencil />
              {t('editStation')}
            </Menu.Item>
            <Menu.Item
              className={cn(menuItemStyles, 'text-danger')}
              onClick={toggleFavorite}
            >
              <Trash2 />
              {t('removeFromFavorites')}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
