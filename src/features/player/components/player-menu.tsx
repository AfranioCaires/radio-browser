import { Menu } from '@base-ui/react/menu'
import { Ellipsis, Share } from 'lucide-react'

import { menuItemStyles, menuPopupStyles } from '@/components/ui/menu/menu-styles'
import { useTranslation } from '@/features/i18n/hooks/use-translation'
import { useOverlayStore } from '@/features/shell/stores/overlay-store'
import { SongMenuItem } from '@/features/songs/components/song-menu-item'
import type { Station } from '@/features/stations/lib/station'

import { useSleepTimer } from '../hooks/use-sleep-timer'
import { QualitySubmenu } from './quality-submenu'
import { SleepTimerSubmenu } from './sleep-timer-submenu'

export function PlayerMenu({ station }: { station: Station }) {
  const { t } = useTranslation()
  const { remaining } = useSleepTimer()
  const openSheet = useOverlayStore((state) => state.openSheet)

  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={t('more')}
        title={t('more')}
        className='flex h-11 min-w-11 shrink-0 pressable items-center justify-center gap-1.5 rounded-full px-2.5 whitespace-nowrap tabular-nums hover:bg-glass data-popup-open:bg-glass'
      >
        <Ellipsis className='size-5' />
        {remaining > 0 && `${remaining} min`}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          side='top'
          align='end'
          sideOffset={12}
          collisionPadding={10}
          className='z-50'
        >
          <Menu.Popup className={menuPopupStyles}>
            <SongMenuItem station={station} />
            <Menu.Item
              className={menuItemStyles}
              onClick={() => openSheet({ type: 'share', station })}
            >
              <Share />
              {t('shareStation')}
            </Menu.Item>
            <QualitySubmenu station={station} />
            <SleepTimerSubmenu />
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
